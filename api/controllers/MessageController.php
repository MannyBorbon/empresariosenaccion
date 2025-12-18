<?php
class MessageController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    private function getUserIdFromToken() {
        $headers = getallheaders();
        $token = null;
        foreach($headers as $key => $value) {
            if(strtolower($key) === 'authorization') {
                $token = str_replace('Bearer ', '', $value);
                break;
            }
        }
        if (!$token) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return null;
        }
        
        $query = "SELECT id FROM users WHERE auth_token = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$token]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "Token invalido"]);
            return null;
        }
        
        return $user['id'];
    }

    public function getMessages() {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        $type = isset($_GET['type']) ? $_GET['type'] : 'inbox';

        if ($type === 'sent') {
            $query = "SELECT m.*, u.name as receiver_name, u.avatar as receiver_avatar 
                      FROM messages m 
                      JOIN users u ON m.receiver_id = u.id 
                      WHERE m.sender_id = ? 
                      ORDER BY m.created_at DESC";
        } else {
            $query = "SELECT m.*, u.name as sender_name, u.avatar as sender_avatar 
                      FROM messages m 
                      JOIN users u ON m.sender_id = u.id 
                      WHERE m.receiver_id = ? 
                      ORDER BY m.created_at DESC";
        }

        $stmt = $this->conn->prepare($query);
        $stmt->execute([$userId]);
        $messages = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode($messages);
    }

    public function sendMessage($data) {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        if (empty($data['receiver_id']) || empty($data['content'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Faltan datos requeridos"]);
            return;
        }

        $query = "INSERT INTO messages (sender_id, receiver_id, subject, content) 
                  VALUES (?, ?, ?, ?)";
        
        $stmt = $this->conn->prepare($query);
        $subject = $data['subject'] ?? 'Mensaje';
        $content = htmlspecialchars(strip_tags($data['content']));

        if ($stmt->execute([$userId, $data['receiver_id'], $subject, $content])) {
            echo json_encode([
                "success" => true, 
                "message" => "Mensaje enviado",
                "id" => $this->conn->lastInsertId()
            ]);
        } else {
            http_response_code(503);
            echo json_encode(["success" => false, "message" => "Error al enviar mensaje"]);
        }
    }

    public function markAsRead($messageId) {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        $query = "UPDATE messages SET is_read = TRUE WHERE id = ? AND receiver_id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$messageId, $userId]);

        echo json_encode(["success" => true]);
    }

    public function getUnreadCount() {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        $query = "SELECT COUNT(*) as count FROM messages WHERE receiver_id = ? AND is_read = FALSE";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$userId]);
        $count = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

        echo json_encode(["success" => true, "count" => (int)$count]);
    }
}
?>
