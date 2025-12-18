<?php
class NotificationController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    private function getUserFromToken() {
        $headers = getallheaders();
        $token = null;
        foreach($headers as $key => $value) {
            if(strtolower($key) === 'authorization') {
                $token = str_replace('Bearer ', '', $value);
                break;
            }
        }
        if (!$token) return null;
        
        $query = "SELECT id FROM users WHERE auth_token = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function getNotifications() {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
        $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 20;
        $offset = ($page - 1) * $limit;

        $query = "SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$user['id'], $limit, $offset]);
        $notifications = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get unread count
        $countQuery = "SELECT COUNT(*) as unread FROM notifications WHERE user_id = ? AND is_read = FALSE";
        $countStmt = $this->conn->prepare($countQuery);
        $countStmt->execute([$user['id']]);
        $unreadCount = $countStmt->fetch(PDO::FETCH_ASSOC)['unread'];

        echo json_encode([
            "success" => true,
            "notifications" => $notifications,
            "unread_count" => (int)$unreadCount
        ]);
    }

    public function markAsRead($notificationId = null) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if ($notificationId) {
            // Mark single notification
            $query = "UPDATE notifications SET is_read = TRUE WHERE id = ? AND user_id = ?";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([$notificationId, $user['id']]);
        } else {
            // Mark all as read
            $query = "UPDATE notifications SET is_read = TRUE WHERE user_id = ? AND is_read = FALSE";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([$user['id']]);
        }

        echo json_encode(["success" => true, "message" => "Notificaciones marcadas como leídas"]);
    }

    public function deleteNotification($notificationId) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $query = "DELETE FROM notifications WHERE id = ? AND user_id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$notificationId, $user['id']]);

        echo json_encode(["success" => true, "message" => "Notificación eliminada"]);
    }

    public function getUnreadCount() {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $query = "SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = FALSE";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$user['id']]);
        $count = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

        echo json_encode(["success" => true, "count" => (int)$count]);
    }
}
?>
