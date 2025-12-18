<?php
class MemberController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getDashboardStats() {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        // 1. Referral Count
        $stmt = $this->conn->prepare("SELECT COUNT(*) as count FROM users WHERE referred_by = :id");
        $stmt->bindParam(':id', $userId);
        $stmt->execute();
        $referrals = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

        // 2. Connections (Friendships/Network) - For now using connections column in users table or counting logic if table existed
        // The schema has 'connections' INT in users table, let's use that for now, or count real connections if we implemented a connection table
        // We haven't implemented a connections table fully (just crm_contacts), so let's stick to the column in users
        $stmt = $this->conn->prepare("SELECT connections, points FROM users WHERE id = :id");
        $stmt->bindParam(':id', $userId);
        $stmt->execute();
        $userRow = $stmt->fetch(PDO::FETCH_ASSOC);
        $connections = $userRow['connections'];
        $points = $userRow['points'];

        // 3. Events Attended
        $stmt = $this->conn->prepare("SELECT COUNT(*) as count FROM event_attendees WHERE user_id = :id AND status = 'attended'");
        $stmt->bindParam(':id', $userId);
        $stmt->execute();
        $eventsAttended = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

        // 4. Recent Activity (Mocked or Real)
        // We can fetch from point_transactions, toolbox_requests, etc.
        $recentActivity = [];
        
        // Get recent point transactions
        $stmt = $this->conn->prepare("SELECT amount, type, description, created_at FROM point_transactions WHERE user_id = :id ORDER BY created_at DESC LIMIT 3");
        $stmt->bindParam(':id', $userId);
        $stmt->execute();
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $recentActivity[] = [
                'type' => 'points',
                'text' => "Ganaste {$row['amount']} puntos: {$row['description']}",
                'time' => $row['created_at']
            ];
        }

        // Get recent toolbox requests
        $stmt = $this->conn->prepare("SELECT s.name, tr.status, tr.created_at FROM toolbox_requests tr JOIN toolbox_services s ON tr.service_id = s.id WHERE tr.user_id = :id ORDER BY tr.created_at DESC LIMIT 2");
        $stmt->bindParam(':id', $userId);
        $stmt->execute();
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $recentActivity[] = [
                'type' => 'toolbox',
                'text' => "Solicitud {$row['name']} está " . ($row['status'] == 'pending' ? 'pendiente' : $row['status']),
                'time' => $row['created_at']
            ];
        }
        
        // Sort combined activity
        usort($recentActivity, function($a, $b) {
            return strtotime($b['time']) - strtotime($a['time']);
        });

        echo json_encode([
            "stats" => [
                "points" => $points,
                "connections" => $connections,
                "referrals" => $referrals,
                "events_attended" => $eventsAttended
            ],
            "recent_activity" => array_slice($recentActivity, 0, 5)
        ]);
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
