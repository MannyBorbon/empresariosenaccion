<?php
class ToolboxController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getServices() {
        // Get official services
        $query = "SELECT * FROM toolbox_services WHERE status = 'active'";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $officialServices = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get provider services (approved members)
        $pQuery = "SELECT tp.*, u.name as provider_name, u.company as provider_company, u.avatar as provider_avatar 
                   FROM toolbox_providers tp
                   JOIN users u ON tp.user_id = u.id
                   WHERE tp.status = 'approved'";
        $pStmt = $this->conn->prepare($pQuery);
        $pStmt->execute();
        $providerServices = $pStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            "official" => $officialServices,
            "community" => $providerServices
        ]);
    }

    public function applyAsProvider($data) {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        $query = "INSERT INTO toolbox_providers (user_id, service_name, description, category, base_price, member_discount_percentage) 
                  VALUES (:user_id, :service_name, :description, :category, :base_price, :member_discount_percentage)";
        
        $stmt = $this->conn->prepare($query);
        
        $service_name = htmlspecialchars(strip_tags($data['service_name']));
        $description = htmlspecialchars(strip_tags($data['description']));
        $category = htmlspecialchars(strip_tags($data['category']));
        $base_price = $data['base_price'];
        $discount = $data['member_discount_percentage']; // Members must offer a discount

        $stmt->bindParam(':user_id', $userId);
        $stmt->bindParam(':service_name', $service_name);
        $stmt->bindParam(':description', $description);
        $stmt->bindParam(':category', $category);
        $stmt->bindParam(':base_price', $base_price);
        $stmt->bindParam(':member_discount_percentage', $discount);

        if ($stmt->execute()) {
            echo json_encode(array("message" => "Application submitted successfully. Pending approval."));
        } else {
            http_response_code(503);
            echo json_encode(array("message" => "Unable to submit application."));
        }
    }

    public function requestService($data) {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        // Logic to apply points for extra discount could go here
        // For now, simple request creation
        $query = "INSERT INTO toolbox_requests (user_id, service_id, details, total_amount, status) 
                  VALUES (:user_id, :service_id, :details, :total_amount, 'pending')";
        
        $stmt = $this->conn->prepare($query);
        
        $serviceId = $data['service_id'];
        $details = htmlspecialchars(strip_tags($data['details']));
        $amount = $data['amount']; // Should be verified on server side normally

        $stmt->bindParam(':user_id', $userId);
        $stmt->bindParam(':service_id', $serviceId);
        $stmt->bindParam(':details', $details);
        $stmt->bindParam(':total_amount', $amount);

        if ($stmt->execute()) {
            echo json_encode(array("message" => "Service requested successfully."));
        } else {
            http_response_code(503);
            echo json_encode(array("message" => "Unable to request service."));
        }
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
