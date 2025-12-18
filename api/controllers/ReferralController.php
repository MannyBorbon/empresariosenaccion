<?php
class ReferralController {
    private $conn;
    private $pointsPerReferral = 100;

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
        
        $query = "SELECT id, name, email, referral_code, points FROM users WHERE auth_token = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function sendReferral($data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (empty($data['email'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Email es requerido"]);
            return;
        }

        // Check if email is already a member
        $checkQuery = "SELECT id FROM users WHERE email = ?";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$data['email']]);
        
        $referralType = 'external';
        $existingUser = $checkStmt->fetch(PDO::FETCH_ASSOC);
        
        if ($existingUser) {
            $referralType = 'internal';
            // Check if already referred
            $refCheckQuery = "SELECT id FROM referrals WHERE referrer_id = ? AND referred_user_id = ?";
            $refCheckStmt = $this->conn->prepare($refCheckQuery);
            $refCheckStmt->execute([$user['id'], $existingUser['id']]);
            if ($refCheckStmt->fetch()) {
                http_response_code(400);
                echo json_encode(["success" => false, "message" => "Ya has referido a este usuario"]);
                return;
            }
        }

        // Check if already sent referral to this email
        $existingRefQuery = "SELECT id FROM referrals WHERE referrer_id = ? AND referred_email = ? AND status = 'pending'";
        $existingRefStmt = $this->conn->prepare($existingRefQuery);
        $existingRefStmt->execute([$user['id'], $data['email']]);
        if ($existingRefStmt->fetch()) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Ya enviaste una invitación a este email"]);
            return;
        }

        // Create referral
        $query = "INSERT INTO referrals (referrer_id, referred_email, referred_name, referred_user_id, referral_type, message, status) 
                  VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([
            $user['id'],
            $data['email'],
            $data['name'] ?? null,
            $existingUser ? $existingUser['id'] : null,
            $referralType,
            $data['message'] ?? null,
            $existingUser ? 'registered' : 'pending'
        ]);

        // If internal referral, award points immediately
        if ($referralType === 'internal') {
            $this->awardReferralPoints($user['id'], $existingUser['id'], $this->conn->lastInsertId());
        }

        // TODO: Send email notification

        echo json_encode([
            "success" => true, 
            "message" => $referralType === 'internal' 
                ? "Referido interno registrado. ¡Puntos otorgados!" 
                : "Invitación enviada correctamente",
            "referral_type" => $referralType
        ]);
    }

    public function getMyReferrals() {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $query = "SELECT r.*, 
                    u.name as referred_user_name, u.avatar as referred_user_avatar, 
                    u.company as referred_user_company, u.status as referred_user_status
                  FROM referrals r
                  LEFT JOIN users u ON r.referred_user_id = u.id
                  WHERE r.referrer_id = ?
                  ORDER BY r.created_at DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$user['id']]);
        $referrals = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get stats
        $statsQuery = "SELECT 
                        COUNT(*) as total,
                        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active,
                        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
                        SUM(points_awarded) as total_points
                       FROM referrals WHERE referrer_id = ?";
        $statsStmt = $this->conn->prepare($statsQuery);
        $statsStmt->execute([$user['id']]);
        $stats = $statsStmt->fetch(PDO::FETCH_ASSOC);

        echo json_encode([
            "success" => true,
            "referrals" => $referrals,
            "stats" => $stats,
            "referral_code" => $user['referral_code']
        ]);
    }

    public function getReferralNetwork() {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        // Level 1: Direct referrals
        $level1Query = "SELECT u.id, u.name, u.avatar, u.company, u.status, u.created_at,
                              (SELECT COUNT(*) FROM referrals WHERE referrer_id = u.id AND status = 'active') as their_referrals
                        FROM users u
                        WHERE u.referred_by = ?
                        ORDER BY u.created_at DESC";
        $level1Stmt = $this->conn->prepare($level1Query);
        $level1Stmt->execute([$user['id']]);
        $level1 = $level1Stmt->fetchAll(PDO::FETCH_ASSOC);

        // Level 2: Referrals of referrals
        $level2 = [];
        foreach ($level1 as $l1) {
            $level2Query = "SELECT u.id, u.name, u.avatar, u.company, u.status, u.created_at, ? as referred_by_id
                           FROM users u
                           WHERE u.referred_by = ?
                           ORDER BY u.created_at DESC";
            $level2Stmt = $this->conn->prepare($level2Query);
            $level2Stmt->execute([$l1['id'], $l1['id']]);
            $l2Results = $level2Stmt->fetchAll(PDO::FETCH_ASSOC);
            $level2 = array_merge($level2, $l2Results);
        }

        echo json_encode([
            "success" => true,
            "network" => [
                "level1" => $level1,
                "level2" => $level2
            ],
            "totals" => [
                "level1" => count($level1),
                "level2" => count($level2)
            ]
        ]);
    }

    public function processReferralSignup($newUserId, $referralCode) {
        // Find referrer by code
        $referrerQuery = "SELECT id FROM users WHERE referral_code = ?";
        $referrerStmt = $this->conn->prepare($referrerQuery);
        $referrerStmt->execute([$referralCode]);
        $referrer = $referrerStmt->fetch(PDO::FETCH_ASSOC);

        if (!$referrer) return false;

        // Update user's referred_by
        $updateQuery = "UPDATE users SET referred_by = ? WHERE id = ?";
        $updateStmt = $this->conn->prepare($updateQuery);
        $updateStmt->execute([$referrer['id'], $newUserId]);

        // Get new user email
        $newUserQuery = "SELECT email FROM users WHERE id = ?";
        $newUserStmt = $this->conn->prepare($newUserQuery);
        $newUserStmt->execute([$newUserId]);
        $newUser = $newUserStmt->fetch(PDO::FETCH_ASSOC);

        // Check if there's a pending referral
        $refQuery = "SELECT id FROM referrals WHERE referrer_id = ? AND referred_email = ? AND status = 'pending'";
        $refStmt = $this->conn->prepare($refQuery);
        $refStmt->execute([$referrer['id'], $newUser['email']]);
        $existingRef = $refStmt->fetch(PDO::FETCH_ASSOC);

        if ($existingRef) {
            // Update existing referral
            $updateRefQuery = "UPDATE referrals SET referred_user_id = ?, status = 'registered', converted_at = NOW() WHERE id = ?";
            $updateRefStmt = $this->conn->prepare($updateRefQuery);
            $updateRefStmt->execute([$newUserId, $existingRef['id']]);
            $referralId = $existingRef['id'];
        } else {
            // Create new referral record
            $createRefQuery = "INSERT INTO referrals (referrer_id, referred_email, referred_user_id, referral_type, status, converted_at) 
                              VALUES (?, ?, ?, 'external', 'registered', NOW())";
            $createRefStmt = $this->conn->prepare($createRefQuery);
            $createRefStmt->execute([$referrer['id'], $newUser['email'], $newUserId]);
            $referralId = $this->conn->lastInsertId();
        }

        // Award points to referrer
        $this->awardReferralPoints($referrer['id'], $newUserId, $referralId);

        return true;
    }

    private function awardReferralPoints($referrerId, $referredUserId, $referralId) {
        // Get current balance
        $balanceQuery = "SELECT points FROM users WHERE id = ?";
        $balanceStmt = $this->conn->prepare($balanceQuery);
        $balanceStmt->execute([$referrerId]);
        $currentPoints = $balanceStmt->fetch(PDO::FETCH_ASSOC)['points'] ?? 0;
        
        $newBalance = $currentPoints + $this->pointsPerReferral;

        // Update user points and referral count
        $updateQuery = "UPDATE users SET points = ?, total_points_earned = total_points_earned + ?, total_referrals = total_referrals + 1 WHERE id = ?";
        $updateStmt = $this->conn->prepare($updateQuery);
        $updateStmt->execute([$newBalance, $this->pointsPerReferral, $referrerId]);

        // Update referral record
        $updateRefQuery = "UPDATE referrals SET points_awarded = ?, status = 'active' WHERE id = ?";
        $updateRefStmt = $this->conn->prepare($updateRefQuery);
        $updateRefStmt->execute([$this->pointsPerReferral, $referralId]);

        // Record transaction
        $transQuery = "INSERT INTO points_transactions (user_id, amount, type, source, reference_id, reference_type, description, balance_after) 
                       VALUES (?, ?, 'earned', 'referral', ?, 'referral', 'Referido directo registrado', ?)";
        $transStmt = $this->conn->prepare($transQuery);
        $transStmt->execute([$referrerId, $this->pointsPerReferral, $referralId, $newBalance]);

        // Create notification
        $this->createNotification($referrerId, 'referral', '¡Nuevo referido!', 
            "Tu referido se ha registrado. Has ganado {$this->pointsPerReferral} puntos.");

        // Check for badges
        $this->checkReferralBadges($referrerId);
    }

    private function checkReferralBadges($userId) {
        $countQuery = "SELECT total_referrals FROM users WHERE id = ?";
        $countStmt = $this->conn->prepare($countQuery);
        $countStmt->execute([$userId]);
        $count = $countStmt->fetch(PDO::FETCH_ASSOC)['total_referrals'];

        $badges = [
            1 => ['type' => 'first_referral', 'name' => '¡Primera Recomendación!', 'desc' => 'Referiste a tu primer miembro', 'icon' => '🎉'],
            5 => ['type' => 'good_start', 'name' => '¡Buen Comienzo!', 'desc' => 'Ya tienes 5 referidos', 'icon' => '👏'],
            10 => ['type' => 'well_done', 'name' => '¡Muy Bien!', 'desc' => 'Referiste a 10 miembros', 'icon' => '⭐'],
            25 => ['type' => 'networker', 'name' => '¡Networker!', 'desc' => 'Tu red crece: 25 referidos', 'icon' => '🤝'],
            50 => ['type' => 'popular', 'name' => '¡Popular!', 'desc' => '¡Referiste a 50 miembros!', 'icon' => '🔥'],
            100 => ['type' => 'influencer', 'name' => '¡Influencer!', 'desc' => '¡Increíble! 100 referidos', 'icon' => '🚀'],
        ];

        foreach ($badges as $threshold => $badge) {
            if ($count >= $threshold) {
                $this->awardBadge($userId, $badge['type'], $badge['name'], $badge['desc'], $badge['icon']);
            }
        }
    }

    private function awardBadge($userId, $type, $name, $description, $icon = '🏆') {
        $checkQuery = "SELECT id FROM user_badges WHERE user_id = ? AND badge_type = ?";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$userId, $type]);
        
        if (!$checkStmt->fetch()) {
            $insertQuery = "INSERT INTO user_badges (user_id, badge_type, badge_name, description, icon) VALUES (?, ?, ?, ?, ?)";
            $insertStmt = $this->conn->prepare($insertQuery);
            $insertStmt->execute([$userId, $type, $name, $description, $icon]);

            $this->createNotification($userId, 'badge', "$icon ¡Nuevo logro!", "Has desbloqueado: $name");
        }
    }

    private function createNotification($userId, $type, $title, $message) {
        $query = "INSERT INTO notifications (user_id, type, title, message) VALUES (?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$userId, $type, $title, $message]);
    }
}
?>
