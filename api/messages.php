<?php
/**
 * API de Mensajes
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
        $tableCheck = $db->query("SHOW TABLES LIKE 'messages'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "conversations" => [], "messages" => []]);
            return;
        }

        $conversationId = isset($_GET['conversation_id']) ? $_GET['conversation_id'] : null;

        if ($conversationId) {
            // Get messages for a conversation
            $query = "SELECT m.*, u.name as sender_name, u.initials as sender_initials, u.avatar as sender_avatar
                      FROM messages m
                      JOIN users u ON m.sender_id = u.id
                      WHERE m.conversation_id = :conversation_id
                      ORDER BY m.created_at ASC";
            $stmt = $db->prepare($query);
            $stmt->bindValue(':conversation_id', $conversationId);
            $stmt->execute();
            $messages = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode(["success" => true, "messages" => $messages]);
        } else {
            // Get conversations list
            $query = "SELECT DISTINCT 
                        CASE WHEN m.sender_id = :user_id THEN m.receiver_id ELSE m.sender_id END as other_user_id,
                        u.name as other_user_name, u.initials as other_user_initials, u.avatar as other_user_avatar,
                        (SELECT content FROM messages WHERE (sender_id = :user_id2 AND receiver_id = u.id) OR (sender_id = u.id AND receiver_id = :user_id3) ORDER BY created_at DESC LIMIT 1) as last_message,
                        (SELECT created_at FROM messages WHERE (sender_id = :user_id4 AND receiver_id = u.id) OR (sender_id = u.id AND receiver_id = :user_id5) ORDER BY created_at DESC LIMIT 1) as last_message_time
                      FROM messages m
                      JOIN users u ON u.id = CASE WHEN m.sender_id = :user_id6 THEN m.receiver_id ELSE m.sender_id END
                      WHERE m.sender_id = :user_id7 OR m.receiver_id = :user_id8
                      ORDER BY last_message_time DESC";
            $stmt = $db->prepare($query);
            for ($i = 1; $i <= 8; $i++) {
                $stmt->bindValue(":user_id" . ($i == 1 ? '' : $i), $userId);
            }
            $stmt->execute();
            $conversations = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode(["success" => true, "conversations" => $conversations]);
        }

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "conversations" => [], "messages" => []]);
    }
}

function handlePost($db, $userId) {
    if (!$userId) {
        http_response_code(401);
        echo json_encode(["success" => false, "error" => "No autorizado"]);
        return;
    }

    $data = json_decode(file_get_contents("php://input"));

    if (empty($data->receiver_id) || empty($data->content)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Destinatario y contenido requeridos"]);
        return;
    }

    try {
        // Create table if not exists
        $db->exec("CREATE TABLE IF NOT EXISTS messages (
            id INT AUTO_INCREMENT PRIMARY KEY,
            sender_id INT NOT NULL,
            receiver_id INT NOT NULL,
            conversation_id VARCHAR(100),
            content TEXT NOT NULL,
            is_read BOOLEAN DEFAULT FALSE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");

        // Generate conversation ID
        $conversationId = min($userId, $data->receiver_id) . '_' . max($userId, $data->receiver_id);

        $query = "INSERT INTO messages (sender_id, receiver_id, conversation_id, content) 
                  VALUES (:sender_id, :receiver_id, :conversation_id, :content)";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':sender_id', $userId);
        $stmt->bindValue(':receiver_id', $data->receiver_id);
        $stmt->bindValue(':conversation_id', $conversationId);
        $stmt->bindValue(':content', $data->content);
        $stmt->execute();

        echo json_encode([
            "success" => true,
            "message" => "Mensaje enviado",
            "id" => $db->lastInsertId()
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}

function handlePut($db, $userId) {
    $data = json_decode(file_get_contents("php://input"));

    // Mark as read
    if (isset($data->action) && $data->action === 'read') {
        try {
            $query = "UPDATE messages SET is_read = TRUE WHERE id = :id AND receiver_id = :user_id";
            $stmt = $db->prepare($query);
            $stmt->bindValue(':id', $data->message_id ?? $data->id);
            $stmt->bindValue(':user_id', $userId);
            $stmt->execute();

            echo json_encode(["success" => true]);
        } catch(PDOException $e) {
            echo json_encode(["success" => false, "error" => $e->getMessage()]);
        }
        return;
    }

    echo json_encode(["success" => false, "error" => "Acción no válida"]);
}

function handleDelete($db, $userId) {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;

    if (!$id) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID requerido"]);
        return;
    }

    try {
        $query = "DELETE FROM messages WHERE id = :id AND sender_id = :user_id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->bindValue(':user_id', $userId);
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Mensaje eliminado"]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>
