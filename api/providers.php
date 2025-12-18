<?php
/**
 * API de Proveedores (Toolbox)
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];
$uri = $_SERVER['REQUEST_URI'];

// Parse action
$action = isset($_GET['action']) ? $_GET['action'] : null;
if (preg_match('/\/providers\/requests/', $uri)) {
    $action = 'requests';
} elseif (preg_match('/\/providers\/request/', $uri)) {
    $action = 'request';
}

switch($method) {
    case 'GET':
        if ($action === 'requests') {
            getMyRequests($db);
        } else {
            getProviders($db);
        }
        break;
    case 'POST':
        createRequest($db);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function getProviders($db) {
    $category = isset($_GET['category']) ? $_GET['category'] : null;

    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'toolbox_services'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "providers" => []]);
            return;
        }

        $query = "SELECT ts.*, tc.name as category_name, u.name as provider_name, u.company as provider_company
                  FROM toolbox_services ts
                  LEFT JOIN toolbox_categories tc ON ts.category_id = tc.id
                  LEFT JOIN users u ON ts.provider_id = u.id
                  WHERE ts.status = 'active'";
        
        if ($category && $category !== 'all') {
            $query .= " AND tc.slug = :category";
        }
        
        $query .= " ORDER BY ts.name ASC";
        
        $stmt = $db->prepare($query);
        if ($category && $category !== 'all') {
            $stmt->bindValue(':category', $category);
        }
        $stmt->execute();
        $providers = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "providers" => $providers]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "providers" => []]);
    }
}

function getMyRequests($db) {
    $headers = getallheaders();
    $token = isset($headers['Authorization']) ? str_replace('Bearer ', '', $headers['Authorization']) : null;

    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'toolbox_requests'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "requests" => []]);
            return;
        }

        $query = "SELECT tr.*, ts.name as service_name
                  FROM toolbox_requests tr
                  LEFT JOIN toolbox_services ts ON tr.service_id = ts.id
                  ORDER BY tr.created_at DESC LIMIT 20";
        $stmt = $db->query($query);
        $requests = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "requests" => $requests]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "requests" => []]);
    }
}

function createRequest($db) {
    $data = json_decode(file_get_contents("php://input"));

    try {
        $db->exec("CREATE TABLE IF NOT EXISTS toolbox_requests (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT,
            service_id INT,
            message TEXT,
            status ENUM('pending', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");

        $query = "INSERT INTO toolbox_requests (user_id, service_id, message) VALUES (:user_id, :service_id, :message)";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':user_id', $data->user_id ?? null);
        $stmt->bindValue(':service_id', $data->service_id ?? $data->provider_id ?? null);
        $stmt->bindValue(':message', $data->message ?? '');
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Solicitud enviada", "id" => $db->lastInsertId()]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>
