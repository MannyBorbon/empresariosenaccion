<?php
/**
 * API de Comisiones - Admin
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        handleGet($db);
        break;
    case 'PUT':
        handlePut($db);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function handleGet($db) {
    try {
        // Check if commissions table exists
        $tableCheck = $db->query("SHOW TABLES LIKE 'commissions'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode([
                "success" => true,
                "commissions" => [],
                "stats" => [
                    "totalCommissions" => 0,
                    "pendingCommissions" => 0,
                    "providersWithCommission" => 0,
                    "avgRate" => 10
                ]
            ]);
            return;
        }

        $period = isset($_GET['period']) ? $_GET['period'] : 'this_month';

        // Get commissions
        $query = "SELECT c.*, 
                  p.name as provider_name, 
                  s.name as service_name,
                  u.name as client_name
                  FROM commissions c 
                  LEFT JOIN users p ON c.provider_id = p.id 
                  LEFT JOIN toolbox_services s ON c.service_id = s.id
                  LEFT JOIN users u ON c.client_id = u.id
                  ORDER BY c.created_at DESC LIMIT 100";

        $stmt = $db->query($query);
        $commissions = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get stats
        $totalCommissions = $db->query("SELECT COALESCE(SUM(amount), 0) as total FROM commissions WHERE status = 'paid'")->fetch()['total'];
        $pendingCommissions = $db->query("SELECT COALESCE(SUM(amount), 0) as total FROM commissions WHERE status = 'pending'")->fetch()['total'];
        $providersWithCommission = $db->query("SELECT COUNT(DISTINCT provider_id) as count FROM commissions")->fetch()['count'];
        $avgRate = $db->query("SELECT COALESCE(AVG(rate), 10) as avg FROM commissions")->fetch()['avg'];

        echo json_encode([
            "success" => true,
            "commissions" => $commissions,
            "stats" => [
                "totalCommissions" => (float)$totalCommissions,
                "pendingCommissions" => (float)$pendingCommissions,
                "providersWithCommission" => (int)$providersWithCommission,
                "avgRate" => round((float)$avgRate, 1)
            ]
        ]);

    } catch(PDOException $e) {
        echo json_encode([
            "success" => true,
            "commissions" => [],
            "stats" => [
                "totalCommissions" => 0,
                "pendingCommissions" => 0,
                "providersWithCommission" => 0,
                "avgRate" => 10
            ]
        ]);
    }
}

function handlePut($db) {
    $data = json_decode(file_get_contents("php://input"));

    if (empty($data->id)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID es requerido"]);
        return;
    }

    try {
        $query = "UPDATE commissions SET status = :status WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $data->id);
        $stmt->bindValue(':status', $data->status ?? 'pending');
        $stmt->execute();

        echo json_encode([
            "success" => true,
            "message" => "Comisión actualizada exitosamente"
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al actualizar comisión: " . $e->getMessage()
        ]);
    }
}
?>
