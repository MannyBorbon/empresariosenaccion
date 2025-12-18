<?php
class AuthController {
    private $conn;
    private $table_name = "users";

    public function __construct($db) {
        $this->conn = $db;
    }

    public function register($data) {
        // Check if email already exists
        $checkQuery = "SELECT id FROM " . $this->table_name . " WHERE email = ?";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$data['email']]);
        if ($checkStmt->fetch()) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Este email ya está registrado"]);
            return;
        }

        // Sanitize
        $name = htmlspecialchars(strip_tags($data['name']));
        $email = htmlspecialchars(strip_tags($data['email']));
        $password = password_hash($data['password'], PASSWORD_BCRYPT);
        $referral_code = $this->generateReferralCode($name);
        
        // Handle referral logic - check for referral code
        $referred_by_id = null;
        $referralCode = $data['referred_by_code'] ?? $data['ref'] ?? null;
        
        if (!empty($referralCode)) {
            $ref_query = "SELECT id FROM " . $this->table_name . " WHERE referral_code = ? LIMIT 1";
            $ref_stmt = $this->conn->prepare($ref_query);
            $ref_stmt->execute([$referralCode]);
            if ($row = $ref_stmt->fetch(PDO::FETCH_ASSOC)) {
                $referred_by_id = $row['id'];
            }
        }

        $query = "INSERT INTO " . $this->table_name . "
                SET
                    name = :name,
                    email = :email,
                    password = :password,
                    referral_code = :referral_code,
                    referred_by = :referred_by,
                    status = 'pending'";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':name', $name);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':password', $password);
        $stmt->bindParam(':referral_code', $referral_code);
        $stmt->bindParam(':referred_by', $referred_by_id);

        if ($stmt->execute()) {
            $newUserId = $this->conn->lastInsertId();
            
            // Process referral with full system (points, badges, notifications)
            if ($referred_by_id) {
                include_once 'ReferralController.php';
                $referralCtrl = new ReferralController($this->conn);
                $referralCtrl->processReferralSignup($newUserId, $referralCode);
            }

            echo json_encode([
                "success" => true,
                "message" => "Usuario registrado exitosamente",
                "user_id" => $newUserId
            ]);
        } else {
            http_response_code(503);
            echo json_encode(["success" => false, "message" => "Error al registrar usuario"]);
        }
    }

    public function login($data) {
        $query = "SELECT id, name, email, password, role, status, avatar, referral_code FROM " . $this->table_name . " WHERE email = ? LIMIT 0,1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $data['email']);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            if (password_verify($data['password'], $row['password'])) {
                // Generate simple token (in prod use JWT)
                $token = bin2hex(random_bytes(32));
                
                // Save token
                $update = "UPDATE " . $this->table_name . " SET auth_token = :token WHERE id = :id";
                $up_stmt = $this->conn->prepare($update);
                $up_stmt->bindParam(':token', $token);
                $up_stmt->bindParam(':id', $row['id']);
                $up_stmt->execute();

                unset($row['password']);
                $row['token'] = $token;
                
                echo json_encode($row);
            } else {
                http_response_code(401);
                echo json_encode(array("message" => "Invalid password."));
            }
        } else {
            http_response_code(404);
            echo json_encode(array("message" => "User not found."));
        }
    }
    
    public function me() {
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
            echo json_encode(array("message" => "Unauthorized"));
            return;
        }
        
        $query = "SELECT id, name, email, role, status, avatar, referral_code, company, title, points, total_referrals, total_points_earned FROM " . $this->table_name . " WHERE auth_token = :token LIMIT 0,1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':token', $token);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            echo json_encode($row);
        } else {
            http_response_code(401);
            echo json_encode(array("message" => "Invalid token"));
        }
    }

    private function generateReferralCode($name) {
        return strtoupper(substr($name, 0, 3)) . rand(1000, 9999);
    }
}
?>
