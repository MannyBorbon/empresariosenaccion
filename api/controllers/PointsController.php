<?php
class PointsController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    // Método interno para agregar puntos
    public function addPoints($userId, $amount, $type, $description, $referenceId = null) {
        try {
            $this->conn->beginTransaction();

            // 1. Insert transaction
            $query = "INSERT INTO point_transactions (user_id, amount, type, description, reference_id) VALUES (:user_id, :amount, :type, :description, :reference_id)";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(':user_id', $userId);
            $stmt->bindParam(':amount', $amount);
            $stmt->bindParam(':type', $type);
            $stmt->bindParam(':description', $description);
            $stmt->bindParam(':reference_id', $referenceId);
            $stmt->execute();

            // 2. Update user balance
            $update = "UPDATE users SET points = points + :amount WHERE id = :user_id";
            $upStmt = $this->conn->prepare($update);
            $upStmt->bindParam(':amount', $amount);
            $upStmt->bindParam(':user_id', $userId);
            $upStmt->execute();

            $this->conn->commit();
            return true;
        } catch (Exception $e) {
            $this->conn->rollBack();
            return false;
        }
    }

    public function getBalance() {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        $query = "SELECT points FROM users WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $userId);
        $stmt->execute();
        
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        echo json_encode(["points" => $row['points']]);
    }

    public function getHistory() {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        $query = "SELECT * FROM point_transactions WHERE user_id = :id ORDER BY created_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $userId);
        $stmt->execute();
        
        $history = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($history);
    }

    private function getUserIdFromToken() {
        $headers = apache_request_headers();
        if (!isset($headers['Authorization'])) {
            http_response_code(401);
            echo json_encode(array("message" => "Unauthorized"));
            return null;
        }
        $token = str_replace('Bearer ', '', $headers['Authorization']);
        
        $query = "SELECT id FROM users WHERE auth_token = :token LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':token', $token);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            return $row['id'];
        }
        
        http_response_code(401);
        echo json_encode(array("message" => "Invalid token"));
        return null;
    }
}
?>
