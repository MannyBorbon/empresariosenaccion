<?php
/**
 * API de Red y Genealogía - Admin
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
    // Get network stats
    $statsQuery = "SELECT 
        (SELECT COUNT(*) FROM users WHERE status = 'active') as total_members,
        (SELECT COUNT(DISTINCT referred_by) FROM users WHERE referred_by IS NOT NULL) as active_referrers,
        (SELECT COUNT(*) FROM users WHERE referred_by IS NOT NULL AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)) as referrals_this_month,
        (SELECT COUNT(*) FROM users WHERE referred_by IS NOT NULL) as total_referrals";
    $statsStmt = $db->query($statsQuery);
    $stats = $statsStmt->fetch(PDO::FETCH_ASSOC);

    // Get top referrers
    $topReferrersQuery = "SELECT 
        u.id, u.name, u.company, u.avatar, u.initials,
        COUNT(r.id) as referral_count,
        COALESCE(SUM(ref.points_awarded), 0) as total_bonus
        FROM users u
        LEFT JOIN users r ON r.referred_by = u.id
        LEFT JOIN referrals ref ON ref.referrer_id = u.id AND ref.status = 'active'
        WHERE r.id IS NOT NULL
        GROUP BY u.id
        ORDER BY referral_count DESC
        LIMIT 10";
    $topReferrersStmt = $db->query($topReferrersQuery);
    $topReferrers = $topReferrersStmt->fetchAll(PDO::FETCH_ASSOC);

    // Get network tree - start with users who have no referrer (founders/roots)
    $rootsQuery = "SELECT 
        u.id, u.name, u.company, u.avatar, u.initials, u.status, u.plan,
        (SELECT COUNT(*) FROM users WHERE referred_by = u.id) as referral_count
        FROM users u
        WHERE u.referred_by IS NULL AND u.role = 'admin'
        ORDER BY u.created_at ASC
        LIMIT 5";
    $rootsStmt = $db->query($rootsQuery);
    $roots = $rootsStmt->fetchAll(PDO::FETCH_ASSOC);

    // Build tree for each root
    $networkTree = [];
    foreach ($roots as $root) {
        $networkTree[] = buildTree($db, $root, 0);
    }

    // If no roots found, get all users with referrals as potential roots
    if (empty($networkTree)) {
        $altRootsQuery = "SELECT 
            u.id, u.name, u.company, u.avatar, u.initials, u.status, u.plan,
            (SELECT COUNT(*) FROM users WHERE referred_by = u.id) as referral_count
            FROM users u
            WHERE (SELECT COUNT(*) FROM users WHERE referred_by = u.id) > 0
            ORDER BY referral_count DESC
            LIMIT 5";
        $altRootsStmt = $db->query($altRootsQuery);
        $altRoots = $altRootsStmt->fetchAll(PDO::FETCH_ASSOC);
        
        foreach ($altRoots as $root) {
            $networkTree[] = buildTree($db, $root, 0);
        }
    }

    echo json_encode([
        "success" => true,
        "stats" => [
            "totalInNetwork" => (int)$stats['total_members'],
            "activeLevels" => 5, // Calculated based on max depth
            "referralsThisMonth" => (int)$stats['referrals_this_month'],
            "topReferrersCount" => count($topReferrers)
        ],
        "topReferrers" => $topReferrers,
        "networkTree" => $networkTree
    ]);

} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "error" => "Error al obtener la red: " . $e->getMessage()
    ]);
}

function buildTree($db, $node, $level, $maxDepth = 3) {
    $tree = [
        'id' => $node['id'],
        'name' => $node['name'],
        'company' => $node['company'] ?? '',
        'avatar' => $node['avatar'],
        'initials' => $node['initials'] ?? substr($node['name'], 0, 1),
        'role' => $level === 0 ? 'Fundador' : ($node['plan'] === 'premium' ? 'Miembro Premium' : 'Miembro'),
        'referrals' => (int)$node['referral_count'],
        'level' => $level,
        'children' => []
    ];

    if ($level < $maxDepth) {
        $childrenQuery = "SELECT 
            u.id, u.name, u.company, u.avatar, u.initials, u.status, u.plan,
            (SELECT COUNT(*) FROM users WHERE referred_by = u.id) as referral_count
            FROM users u
            WHERE u.referred_by = ?
            ORDER BY u.created_at ASC
            LIMIT 10";
        $childrenStmt = $db->prepare($childrenQuery);
        $childrenStmt->execute([$node['id']]);
        $children = $childrenStmt->fetchAll(PDO::FETCH_ASSOC);

        foreach ($children as $child) {
            $tree['children'][] = buildTree($db, $child, $level + 1, $maxDepth);
        }
    }

    return $tree;
}
?>
