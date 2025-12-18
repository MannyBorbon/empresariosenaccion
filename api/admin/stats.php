<?php
/**
 * API de Estadísticas del Dashboard Admin
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$type = isset($_GET['type']) ? $_GET['type'] : null;

// If requesting member stats specifically
if ($type === 'members') {
    try {
        $total = $db->query("SELECT COUNT(*) FROM users WHERE role = 'member'")->fetchColumn();
        $active = $db->query("SELECT COUNT(*) FROM users WHERE role = 'member' AND status = 'active'")->fetchColumn();
        $pending = $db->query("SELECT COUNT(*) FROM users WHERE role = 'member' AND status = 'pending'")->fetchColumn();
        $inactive = $db->query("SELECT COUNT(*) FROM users WHERE role = 'member' AND status = 'inactive'")->fetchColumn();
        
        echo json_encode([
            "success" => true,
            "total" => (int)$total,
            "active" => (int)$active,
            "pending" => (int)$pending,
            "inactive" => (int)$inactive
        ]);
        exit();
    } catch(PDOException $e) {
        echo json_encode(["success" => true, "total" => 0, "active" => 0, "pending" => 0, "inactive" => 0]);
        exit();
    }
}

try {
    // Total de miembros activos
    $queryMembers = "SELECT COUNT(*) as total FROM users WHERE status = 'active' AND role = 'member'";
    $stmtMembers = $db->prepare($queryMembers);
    $stmtMembers->execute();
    $totalMembers = $stmtMembers->fetch(PDO::FETCH_ASSOC)['total'];

    // Miembros nuevos este mes
    $queryNewMembers = "SELECT COUNT(*) as total FROM users 
                        WHERE status = 'active' AND role = 'member' 
                        AND MONTH(created_at) = MONTH(CURRENT_DATE()) 
                        AND YEAR(created_at) = YEAR(CURRENT_DATE())";
    $stmtNewMembers = $db->prepare($queryNewMembers);
    $stmtNewMembers->execute();
    $newMembersThisMonth = $stmtNewMembers->fetch(PDO::FETCH_ASSOC)['total'];

    // Miembros del mes pasado para calcular cambio
    $queryLastMonth = "SELECT COUNT(*) as total FROM users 
                       WHERE status = 'active' AND role = 'member' 
                       AND MONTH(created_at) = MONTH(DATE_SUB(CURRENT_DATE(), INTERVAL 1 MONTH)) 
                       AND YEAR(created_at) = YEAR(DATE_SUB(CURRENT_DATE(), INTERVAL 1 MONTH))";
    $stmtLastMonth = $db->prepare($queryLastMonth);
    $stmtLastMonth->execute();
    $lastMonthMembers = $stmtLastMonth->fetch(PDO::FETCH_ASSOC)['total'];
    
    $memberChange = $lastMonthMembers > 0 
        ? round((($newMembersThisMonth - $lastMonthMembers) / $lastMonthMembers) * 100) 
        : ($newMembersThisMonth > 0 ? 100 : 0);

    // Eventos este mes
    $queryEvents = "SELECT COUNT(*) as total FROM events 
                    WHERE MONTH(date) = MONTH(CURRENT_DATE()) 
                    AND YEAR(date) = YEAR(CURRENT_DATE())";
    $stmtEvents = $db->prepare($queryEvents);
    $stmtEvents->execute();
    $eventsThisMonth = $stmtEvents->fetch(PDO::FETCH_ASSOC)['total'];

    // Solicitudes pendientes (toolbox)
    $queryPending = "SELECT COUNT(*) as total FROM toolbox_requests WHERE status = 'pending'";
    $stmtPending = $db->prepare($queryPending);
    $stmtPending->execute();
    $pendingRequests = $stmtPending->fetch(PDO::FETCH_ASSOC)['total'];

    // Ingresos mensuales
    $queryRevenue = "SELECT COALESCE(SUM(amount), 0) as total FROM payments 
                     WHERE status = 'completed' 
                     AND MONTH(created_at) = MONTH(CURRENT_DATE()) 
                     AND YEAR(created_at) = YEAR(CURRENT_DATE())";
    $stmtRevenue = $db->prepare($queryRevenue);
    $stmtRevenue->execute();
    $monthlyRevenue = $stmtRevenue->fetch(PDO::FETCH_ASSOC)['total'];

    // Miembros pendientes de aprobación
    $queryPendingMembers = "SELECT COUNT(*) as total FROM users WHERE status = 'pending'";
    $stmtPendingMembers = $db->prepare($queryPendingMembers);
    $stmtPendingMembers->execute();
    $pendingMembers = $stmtPendingMembers->fetch(PDO::FETCH_ASSOC)['total'];

    http_response_code(200);
    echo json_encode([
        "success" => true,
        "stats" => [
            "totalMembers" => (int)$totalMembers,
            "memberChange" => $memberChange,
            "eventsThisMonth" => (int)$eventsThisMonth,
            "monthlyRevenue" => (float)$monthlyRevenue,
            "pendingRequests" => (int)$pendingRequests,
            "pendingMembers" => (int)$pendingMembers,
            "newMembersThisMonth" => (int)$newMembersThisMonth
        ]
    ]);

} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "error" => "Error al obtener estadísticas: " . $e->getMessage()
    ]);
}
?>
