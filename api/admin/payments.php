<?php
/**
 * API de Pagos - Admin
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
        // Check if payments table exists
        $tableCheck = $db->query("SHOW TABLES LIKE 'payments'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode([
                "success" => true,
                "payments" => [],
                "stats" => [
                    "totalRevenue" => 0,
                    "paymentsThisMonth" => 0,
                    "pending" => 0,
                    "successRate" => 100
                ]
            ]);
            return;
        }

        $status = isset($_GET['status']) ? $_GET['status'] : null;
        $dateRange = isset($_GET['range']) ? $_GET['range'] : '30d';

        // Get payments
        $query = "SELECT p.*, u.name as member_name, u.email as member_email 
                  FROM payments p 
                  LEFT JOIN users u ON p.user_id = u.id 
                  WHERE 1=1";
        
        if ($status && $status !== 'Todos') {
            $statusMap = ['Completado' => 'completed', 'Pendiente' => 'pending', 'Fallido' => 'failed'];
            $query .= " AND p.status = '" . ($statusMap[$status] ?? $status) . "'";
        }

        $query .= " ORDER BY p.created_at DESC LIMIT 100";

        $stmt = $db->query($query);
        $payments = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get stats
        $totalRevenue = $db->query("SELECT COALESCE(SUM(amount), 0) as total FROM payments WHERE status = 'completed'")->fetch()['total'];
        $paymentsThisMonth = $db->query("SELECT COUNT(*) as count FROM payments WHERE MONTH(created_at) = MONTH(CURRENT_DATE()) AND YEAR(created_at) = YEAR(CURRENT_DATE())")->fetch()['count'];
        $pending = $db->query("SELECT COALESCE(SUM(amount), 0) as total FROM payments WHERE status = 'pending'")->fetch()['total'];
        $totalPayments = $db->query("SELECT COUNT(*) as count FROM payments")->fetch()['count'];
        $completedPayments = $db->query("SELECT COUNT(*) as count FROM payments WHERE status = 'completed'")->fetch()['count'];
        $successRate = $totalPayments > 0 ? round(($completedPayments / $totalPayments) * 100) : 100;

        echo json_encode([
            "success" => true,
            "payments" => $payments,
            "stats" => [
                "totalRevenue" => (float)$totalRevenue,
                "paymentsThisMonth" => (int)$paymentsThisMonth,
                "pending" => (float)$pending,
                "successRate" => $successRate
            ]
        ]);

    } catch(PDOException $e) {
        echo json_encode([
            "success" => true,
            "payments" => [],
            "stats" => [
                "totalRevenue" => 0,
                "paymentsThisMonth" => 0,
                "pending" => 0,
                "successRate" => 100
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
        $query = "UPDATE payments SET status = :status WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $data->id);
        $stmt->bindValue(':status', $data->status ?? 'pending');
        $stmt->execute();

        echo json_encode([
            "success" => true,
            "message" => "Pago actualizado exitosamente"
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al actualizar pago: " . $e->getMessage()
        ]);
    }
}
?>
