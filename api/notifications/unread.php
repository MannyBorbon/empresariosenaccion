<?php
/**
 * API de Notificaciones No Leídas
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

// Get user from token
$headers = getallheaders();
$token = null;
foreach($headers as $key => $value) {
    if(strtolower($key) === 'authorization') {
        $token = str_replace('Bearer ', '', $value);
        break;
    }
}

if (!$token) {
    echo json_encode(["success" => true, "count" => 0]);
    exit();
}

try {
    $userQuery = "SELECT id FROM users WHERE auth_token = ? LIMIT 1";
    $userStmt = $db->prepare($userQuery);
    $userStmt->execute([$token]);
    $user = $userStmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo json_encode(["success" => true, "count" => 0]);
        exit();
    }

    // Check if notifications table exists
    $tableCheck = $db->query("SHOW TABLES LIKE 'notifications'");
    if ($tableCheck->rowCount() === 0) {
        echo json_encode(["success" => true, "count" => 0]);
        exit();
    }

    // Get unread count
    $countQuery = "SELECT COUNT(*) as unread FROM notifications WHERE user_id = ? AND is_read = FALSE";
    $countStmt = $db->prepare($countQuery);
    $countStmt->execute([$user['id']]);
    $result = $countStmt->fetch(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "count" => (int)($result['unread'] ?? 0)
    ]);

} catch(PDOException $e) {
    echo json_encode([
        "success" => true,
        "count" => 0
    ]);
}
?>
