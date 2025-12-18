<?php
/**
 * API de Conexiones
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

// Get token and user
$headers = getallheaders();
$token = null;
foreach($headers as $key => $value) {
    if(strtolower($key) === 'authorization') {
        $token = str_replace('Bearer ', '', $value);
        break;
    }
}
$currentUserId = null;

if ($token) {
    try {
        $stmt = $db->prepare("SELECT id FROM users WHERE auth_token = :token LIMIT 1");
        $stmt->bindValue(':token', $token);
        $stmt->execute();
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($user) {
            $currentUserId = $user['id'];
        }
    } catch(PDOException $e) {}
}

switch($method) {
    case 'GET':
        handleGet($db, $currentUserId);
        break;
    case 'POST':
        handlePost($db, $currentUserId);
        break;
    case 'PUT':
        handlePut($db, $currentUserId);
        break;
    case 'DELETE':
        handleDelete($db, $currentUserId);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function handleGet($db, $userId) {
    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'connections'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "connections" => [], "pending" => []]);
            return;
        }

        $status = isset($_GET['status']) ? $_GET['status'] : null;

        if ($status === 'pending') {
            // Get pending connection requests
            $query = "SELECT c.*, u.name, u.company, u.initials, u.avatar, u.title
                      FROM connections c
                      JOIN users u ON c.user_id = u.id
                      WHERE c.connected_user_id = :user_id AND c.status = 'pending'
                      ORDER BY c.created_at DESC";
            $stmt = $db->prepare($query);
            $stmt->bindValue(':user_id', $userId);
            $stmt->execute();
            $pending = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode(["success" => true, "pending" => $pending]);
        } else {
            // Get all connections
            $query = "SELECT c.*, 
                      CASE WHEN c.user_id = :user_id THEN u2.id ELSE u1.id END as connection_id,
                      CASE WHEN c.user_id = :user_id2 THEN u2.name ELSE u1.name END as name,
                      CASE WHEN c.user_id = :user_id3 THEN u2.company ELSE u1.company END as company,
                      CASE WHEN c.user_id = :user_id4 THEN u2.initials ELSE u1.initials END as initials,
                      CASE WHEN c.user_id = :user_id5 THEN u2.avatar ELSE u1.avatar END as avatar,
                      CASE WHEN c.user_id = :user_id6 THEN u2.title ELSE u1.title END as title
                      FROM connections c
                      JOIN users u1 ON c.user_id = u1.id
                      JOIN users u2 ON c.connected_user_id = u2.id
                      WHERE (c.user_id = :user_id7 OR c.connected_user_id = :user_id8) AND c.status = 'accepted'
                      ORDER BY c.created_at DESC";
            $stmt = $db->prepare($query);
            for ($i = 1; $i <= 8; $i++) {
                $stmt->bindValue(":user_id" . ($i == 1 ? '' : $i), $userId);
            }
            $stmt->execute();
            $connections = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode(["success" => true, "connections" => $connections]);
        }

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "connections" => [], "pending" => []]);
    }
}

function handlePost($db, $userId) {
    if (!$userId) {
        http_response_code(401);
        echo json_encode(["success" => false, "error" => "No autorizado"]);
        return;
    }

    $data = json_decode(file_get_contents("php://input"));

    if (empty($data->user_id)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID de usuario requerido"]);
        return;
    }

    try {
        // Create table if not exists
        $db->exec("CREATE TABLE IF NOT EXISTS connections (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            connected_user_id INT NOT NULL,
            status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");

        // Check if connection already exists
        $checkQuery = "SELECT id, status FROM connections 
                       WHERE (user_id = :user_id1 AND connected_user_id = :connected_id1)
                       OR (user_id = :connected_id2 AND connected_user_id = :user_id2)";
        $checkStmt = $db->prepare($checkQuery);
        $checkStmt->bindValue(':user_id1', $userId);
        $checkStmt->bindValue(':user_id2', $userId);
        $checkStmt->bindValue(':connected_id1', $data->user_id);
        $checkStmt->bindValue(':connected_id2', $data->user_id);
        $checkStmt->execute();
        $existing = $checkStmt->fetch(PDO::FETCH_ASSOC);

        if ($existing) {
            echo json_encode(["success" => false, "error" => "Conexión ya existe", "status" => $existing['status']]);
            return;
        }

        $query = "INSERT INTO connections (user_id, connected_user_id, status) VALUES (:user_id, :connected_user_id, 'pending')";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':user_id', $userId);
        $stmt->bindValue(':connected_user_id', $data->user_id);
        $stmt->execute();

        echo json_encode([
            "success" => true,
            "message" => "Solicitud de conexión enviada",
            "id" => $db->lastInsertId()
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}

function handlePut($db, $userId) {
    $data = json_decode(file_get_contents("php://input"));

    if (empty($data->connection_id) && empty($data->id)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID de conexión requerido"]);
        return;
    }

    $connectionId = $data->connection_id ?? $data->id;
    $action = $data->action ?? 'accept';

    try {
        $newStatus = $action === 'accept' ? 'accepted' : 'rejected';
        
        $query = "UPDATE connections SET status = :status WHERE id = :id AND connected_user_id = :user_id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':status', $newStatus);
        $stmt->bindValue(':id', $connectionId);
        $stmt->bindValue(':user_id', $userId);
        $stmt->execute();

        // Update connection counts if accepted
        if ($newStatus === 'accepted') {
            $db->exec("UPDATE users SET connections = connections + 1 WHERE id IN (
                SELECT user_id FROM connections WHERE id = $connectionId
                UNION
                SELECT connected_user_id FROM connections WHERE id = $connectionId
            )");
        }

        echo json_encode(["success" => true, "message" => "Conexión " . ($action === 'accept' ? 'aceptada' : 'rechazada')]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}

function handleDelete($db, $userId) {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;

    if (!$id) {
        $data = json_decode(file_get_contents("php://input"));
        $id = $data->id ?? $data->connection_id ?? null;
    }

    if (!$id) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID requerido"]);
        return;
    }

    try {
        $query = "DELETE FROM connections WHERE id = :id AND (user_id = :user_id1 OR connected_user_id = :user_id2)";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->bindValue(':user_id1', $userId);
        $stmt->bindValue(':user_id2', $userId);
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Conexión eliminada"]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>
