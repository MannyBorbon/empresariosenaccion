<?php
class ConnectionController {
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
        
        $query = "SELECT id, name, avatar FROM users WHERE auth_token = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function sendRequest($data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (empty($data['user_id'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "ID de usuario requerido"]);
            return;
        }

        $targetId = $data['user_id'];

        if ($targetId == $user['id']) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "No puedes conectarte contigo mismo"]);
            return;
        }

        // Check if connection already exists
        $checkQuery = "SELECT id, status FROM connections WHERE 
                      (user_id = ? AND connected_user_id = ?) OR (user_id = ? AND connected_user_id = ?)";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$user['id'], $targetId, $targetId, $user['id']]);
        $existing = $checkStmt->fetch(PDO::FETCH_ASSOC);

        if ($existing) {
            if ($existing['status'] === 'accepted') {
                echo json_encode(["success" => false, "message" => "Ya están conectados"]);
            } elseif ($existing['status'] === 'pending') {
                echo json_encode(["success" => false, "message" => "Ya hay una solicitud pendiente"]);
            } elseif ($existing['status'] === 'blocked') {
                echo json_encode(["success" => false, "message" => "No se puede enviar solicitud"]);
            }
            return;
        }

        // Create connection request
        $query = "INSERT INTO connections (user_id, connected_user_id, status) VALUES (?, ?, 'pending')";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$user['id'], $targetId]);

        // Notify target user
        $notifQuery = "INSERT INTO notifications (user_id, type, title, message, link) VALUES (?, 'connection', 'Nueva solicitud de conexión', ?, ?)";
        $notifStmt = $this->conn->prepare($notifQuery);
        $notifStmt->execute([$targetId, "{$user['name']} quiere conectar contigo", "/perfil/{$user['id']}"]);

        echo json_encode(["success" => true, "message" => "Solicitud enviada"]);
    }

    public function respondToRequest($data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (empty($data['connection_id']) || empty($data['action'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Datos incompletos"]);
            return;
        }

        $action = $data['action']; // accept or reject
        if (!in_array($action, ['accept', 'reject'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Acción inválida"]);
            return;
        }

        // Check if request exists and is for this user
        $checkQuery = "SELECT * FROM connections WHERE id = ? AND connected_user_id = ? AND status = 'pending'";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$data['connection_id'], $user['id']]);
        $connection = $checkStmt->fetch(PDO::FETCH_ASSOC);

        if (!$connection) {
            http_response_code(404);
            echo json_encode(["success" => false, "message" => "Solicitud no encontrada"]);
            return;
        }

        $newStatus = $action === 'accept' ? 'accepted' : 'rejected';
        
        $updateQuery = "UPDATE connections SET status = ? WHERE id = ?";
        $updateStmt = $this->conn->prepare($updateQuery);
        $updateStmt->execute([$newStatus, $data['connection_id']]);

        if ($action === 'accept') {
            // Update connection counts for both users
            $countQuery = "UPDATE users SET connections = connections + 1 WHERE id IN (?, ?)";
            $countStmt = $this->conn->prepare($countQuery);
            $countStmt->execute([$user['id'], $connection['user_id']]);

            // Notify requester
            $notifQuery = "INSERT INTO notifications (user_id, type, title, message, link) VALUES (?, 'connection', 'Conexión aceptada', ?, ?)";
            $notifStmt = $this->conn->prepare($notifQuery);
            $notifStmt->execute([$connection['user_id'], "{$user['name']} aceptó tu solicitud de conexión", "/perfil/{$user['id']}"]);
        }

        echo json_encode([
            "success" => true, 
            "message" => $action === 'accept' ? "Conexión aceptada" : "Solicitud rechazada"
        ]);
    }

    public function getConnections($userId = null) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $targetId = $userId ?? $user['id'];

        $query = "SELECT u.id, u.name, u.avatar, u.company, u.title, u.is_toolbox_provider, c.created_at as connected_since
                  FROM connections c
                  JOIN users u ON (c.user_id = u.id OR c.connected_user_id = u.id) AND u.id != ?
                  WHERE (c.user_id = ? OR c.connected_user_id = ?) AND c.status = 'accepted'
                  ORDER BY c.created_at DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$targetId, $targetId, $targetId]);
        $connections = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "connections" => $connections]);
    }

    public function getPendingRequests() {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        // Requests received
        $receivedQuery = "SELECT c.id as connection_id, u.id, u.name, u.avatar, u.company, u.title, c.created_at
                         FROM connections c
                         JOIN users u ON c.user_id = u.id
                         WHERE c.connected_user_id = ? AND c.status = 'pending'
                         ORDER BY c.created_at DESC";
        $receivedStmt = $this->conn->prepare($receivedQuery);
        $receivedStmt->execute([$user['id']]);
        $received = $receivedStmt->fetchAll(PDO::FETCH_ASSOC);

        // Requests sent
        $sentQuery = "SELECT c.id as connection_id, u.id, u.name, u.avatar, u.company, u.title, c.created_at
                     FROM connections c
                     JOIN users u ON c.connected_user_id = u.id
                     WHERE c.user_id = ? AND c.status = 'pending'
                     ORDER BY c.created_at DESC";
        $sentStmt = $this->conn->prepare($sentQuery);
        $sentStmt->execute([$user['id']]);
        $sent = $sentStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            "success" => true,
            "received" => $received,
            "sent" => $sent
        ]);
    }

    public function removeConnection($data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (empty($data['user_id'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "ID de usuario requerido"]);
            return;
        }

        $targetId = $data['user_id'];

        $deleteQuery = "DELETE FROM connections WHERE 
                       ((user_id = ? AND connected_user_id = ?) OR (user_id = ? AND connected_user_id = ?))
                       AND status = 'accepted'";
        $deleteStmt = $this->conn->prepare($deleteQuery);
        $deleteStmt->execute([$user['id'], $targetId, $targetId, $user['id']]);

        if ($deleteStmt->rowCount() > 0) {
            // Update connection counts
            $countQuery = "UPDATE users SET connections = GREATEST(0, connections - 1) WHERE id IN (?, ?)";
            $countStmt = $this->conn->prepare($countQuery);
            $countStmt->execute([$user['id'], $targetId]);

            echo json_encode(["success" => true, "message" => "Conexión eliminada"]);
        } else {
            echo json_encode(["success" => false, "message" => "Conexión no encontrada"]);
        }
    }

    public function getSuggestions() {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        // Get users not connected and not pending
        $query = "SELECT u.id, u.name, u.avatar, u.company, u.title, u.industry, u.is_toolbox_provider,
                        (SELECT COUNT(*) FROM connections WHERE 
                         ((user_id = u.id OR connected_user_id = u.id) AND status = 'accepted')) as mutual_connections
                  FROM users u
                  WHERE u.id != ? 
                  AND u.status = 'active'
                  AND u.id NOT IN (
                      SELECT CASE WHEN user_id = ? THEN connected_user_id ELSE user_id END
                      FROM connections 
                      WHERE (user_id = ? OR connected_user_id = ?) AND status IN ('pending', 'accepted')
                  )
                  ORDER BY mutual_connections DESC, RAND()
                  LIMIT 10";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$user['id'], $user['id'], $user['id'], $user['id']]);
        $suggestions = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "suggestions" => $suggestions]);
    }
}
?>
