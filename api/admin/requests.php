<?php
/**
 * API de Solicitudes de Toolbox - Admin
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
    $status = isset($_GET['status']) ? $_GET['status'] : null;
    $recent = isset($_GET['recent']) ? $_GET['recent'] : null;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : ($recent ? 5 : 50);
    
    // Si es recent, devolver solo las últimas solicitudes
    if ($recent) {
        try {
            $query = "SELECT tr.id, tr.status, tr.priority, tr.total_amount, tr.created_at,
                      u.name as user_name, ts.name as service_name
                      FROM toolbox_requests tr
                      LEFT JOIN users u ON tr.user_id = u.id
                      LEFT JOIN toolbox_services ts ON tr.service_id = ts.id
                      ORDER BY tr.created_at DESC LIMIT 5";
            $stmt = $db->query($query);
            $requests = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($requests);
            return;
        } catch(PDOException $e) {
            echo json_encode([]);
            return;
        }
    }
    
    try {
        $query = "SELECT tr.*, 
                  u.name as user_name, u.email as user_email, u.company as user_company,
                  ts.name as service_name, ts.category as service_category
                  FROM toolbox_requests tr
                  JOIN users u ON tr.user_id = u.id
                  JOIN toolbox_services ts ON tr.service_id = ts.id
                  WHERE 1=1";
        
        if ($status) {
            $query .= " AND tr.status = :status";
        }
        
        $query .= " ORDER BY 
                    CASE tr.priority 
                        WHEN 'high' THEN 1 
                        WHEN 'medium' THEN 2 
                        WHEN 'low' THEN 3 
                    END,
                    tr.created_at DESC
                    LIMIT :limit";
        
        $stmt = $db->prepare($query);
        if ($status) {
            $stmt->bindValue(':status', $status);
        }
        $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt->execute();
        
        $requests = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "requests" => $requests,
            "total" => count($requests)
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al obtener solicitudes: " . $e->getMessage()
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
        $query = "UPDATE toolbox_requests SET 
                  status = :status,
                  priority = :priority
                  WHERE id = :id";
        
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $data->id);
        $stmt->bindValue(':status', $data->status ?? 'pending');
        $stmt->bindValue(':priority', $data->priority ?? 'medium');
        
        $stmt->execute();
        
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "message" => "Solicitud actualizada exitosamente"
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al actualizar solicitud: " . $e->getMessage()
        ]);
    }
}
?>
