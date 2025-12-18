<?php
/**
 * API de Analíticas - Admin
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

try {
    $range = isset($_GET['range']) ? $_GET['range'] : '30d';
    
    // Calculate date range
    switch($range) {
        case '7d':
            $dateFilter = "DATE_SUB(NOW(), INTERVAL 7 DAY)";
            break;
        case '90d':
            $dateFilter = "DATE_SUB(NOW(), INTERVAL 90 DAY)";
            break;
        case 'year':
            $dateFilter = "DATE_SUB(NOW(), INTERVAL 1 YEAR)";
            break;
        default:
            $dateFilter = "DATE_SUB(NOW(), INTERVAL 30 DAY)";
    }

    // Get active users count
    $activeUsers = $db->query("SELECT COUNT(*) as count FROM users WHERE status = 'active'")->fetch()['count'];
    
    // Get events count
    $eventsCount = $db->query("SELECT COUNT(*) as count FROM events WHERE created_at >= $dateFilter")->fetch()['count'] ?? 0;
    
    // Get total revenue
    $totalRevenue = 0;
    $revenueCheck = $db->query("SHOW TABLES LIKE 'payments'");
    if ($revenueCheck->rowCount() > 0) {
        $totalRevenue = $db->query("SELECT COALESCE(SUM(amount), 0) as total FROM payments WHERE status = 'completed'")->fetch()['total'];
    }
    
    // Get retention rate (users who logged in last 30 days / total active users)
    $retentionRate = 0;
    if ($activeUsers > 0) {
        $recentLogins = $db->query("SELECT COUNT(DISTINCT id) as count FROM users WHERE status = 'active' AND last_login >= DATE_SUB(NOW(), INTERVAL 30 DAY)")->fetch()['count'] ?? 0;
        $retentionRate = round(($recentLogins / $activeUsers) * 100);
    }
    
    // Calculate changes compared to previous period
    $prevActiveUsers = $db->query("SELECT COUNT(*) as count FROM users WHERE status = 'active' AND created_at < $dateFilter")->fetch()['count'] ?? 0;
    $activeUsersChange = $prevActiveUsers > 0 ? round((($activeUsers - $prevActiveUsers) / $prevActiveUsers) * 100, 1) : 0;
    
    // Activity metrics
    $totalMembers = $db->query("SELECT COUNT(*) as count FROM users WHERE role = 'member'")->fetch()['count'] ?? 1;
    $newRegistrations = $db->query("SELECT COUNT(*) as count FROM users WHERE created_at >= $dateFilter")->fetch()['count'] ?? 0;
    $newRegistrationsRate = $totalMembers > 0 ? round(($newRegistrations / $totalMembers) * 100) : 0;
    
    // Event attendance rate
    $eventAttendanceRate = 0;
    $attendanceCheck = $db->query("SHOW TABLES LIKE 'event_attendees'");
    if ($attendanceCheck->rowCount() > 0) {
        $totalAttendees = $db->query("SELECT COUNT(DISTINCT user_id) as count FROM event_attendees")->fetch()['count'] ?? 0;
        $eventAttendanceRate = $totalMembers > 0 ? round(($totalAttendees / $totalMembers) * 100) : 0;
    }
    
    // Toolbox usage rate
    $toolboxUsageRate = 0;
    $toolboxCheck = $db->query("SHOW TABLES LIKE 'toolbox_requests'");
    if ($toolboxCheck->rowCount() > 0) {
        $toolboxUsers = $db->query("SELECT COUNT(DISTINCT user_id) as count FROM toolbox_requests")->fetch()['count'] ?? 0;
        $toolboxUsageRate = $totalMembers > 0 ? round(($toolboxUsers / $totalMembers) * 100) : 0;
    }
    
    // Active referrals rate
    $referralsRate = 0;
    $usersWithReferrals = $db->query("SELECT COUNT(DISTINCT referred_by) as count FROM users WHERE referred_by IS NOT NULL")->fetch()['count'] ?? 0;
    $referralsRate = $totalMembers > 0 ? round(($usersWithReferrals / $totalMembers) * 100) : 0;
    
    // Get monthly data for chart
    $monthlyData = [];
    for ($i = 5; $i >= 0; $i--) {
        $monthName = date('M', strtotime("-$i months"));
        $monthStart = date('Y-m-01', strtotime("-$i months"));
        $monthEnd = date('Y-m-t', strtotime("-$i months"));
        
        $newMembers = $db->query("SELECT COUNT(*) as count FROM users WHERE created_at BETWEEN '$monthStart' AND '$monthEnd'")->fetch()['count'];
        
        // Get events for this month
        $monthEvents = $db->query("SELECT COUNT(*) as count FROM events WHERE date BETWEEN '$monthStart' AND '$monthEnd'")->fetch()['count'] ?? 0;
        
        // Get revenue for this month
        $monthRevenue = 0;
        if ($revenueCheck->rowCount() > 0) {
            $monthRevenue = $db->query("SELECT COALESCE(SUM(amount), 0) as total FROM payments WHERE status = 'completed' AND created_at BETWEEN '$monthStart' AND '$monthEnd'")->fetch()['total'] ?? 0;
        }
        
        $monthlyData[] = [
            'month' => $monthName,
            'members' => (int)$newMembers,
            'events' => (int)$monthEvents,
            'revenue' => (float)$monthRevenue
        ];
    }
    
    // Get top members
    $topMembersQuery = "SELECT u.id, u.name, u.company, u.avatar, u.initials,
                        (SELECT COUNT(*) FROM users WHERE referred_by = u.id) as referrals,
                        (SELECT COUNT(*) FROM event_attendees WHERE user_id = u.id) as events_attended
                        FROM users u
                        WHERE u.status = 'active'
                        ORDER BY referrals DESC
                        LIMIT 5";
    $topMembersStmt = $db->query($topMembersQuery);
    $topMembers = $topMembersStmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "metrics" => [
            "activeUsers" => (int)$activeUsers,
            "activeUsersChange" => $activeUsersChange,
            "eventsCount" => (int)$eventsCount,
            "totalRevenue" => (float)$totalRevenue,
            "retentionRate" => $retentionRate
        ],
        "activity" => [
            "newRegistrations" => $newRegistrationsRate,
            "eventAttendance" => $eventAttendanceRate,
            "toolboxUsage" => $toolboxUsageRate,
            "activeReferrals" => $referralsRate
        ],
        "monthlyData" => $monthlyData,
        "topMembers" => $topMembers
    ]);

} catch(PDOException $e) {
    echo json_encode([
        "success" => true,
        "metrics" => [
            "activeUsers" => 0,
            "eventsCount" => 0,
            "totalRevenue" => 0,
            "retentionRate" => 0
        ],
        "monthlyData" => [],
        "topMembers" => []
    ]);
}
?>
