<?php
class AdminController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    private function isAdmin() {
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
            return false;
        }
        
        $query = "SELECT role FROM users WHERE auth_token = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$token]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($user && $user['role'] === 'admin') {
            return true;
        }
        
        http_response_code(403);
        echo json_encode(["success" => false, "message" => "Acceso denegado"]);
        return false;
    }

    public function getStats() {
        if (!$this->isAdmin()) return;

        try {
            // 1. Total Members
            $stmt = $this->conn->query("SELECT COUNT(*) as count FROM users WHERE role = 'member'");
            $totalMembers = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

            // 2. Events this month
            $eventsCount = 0;
            try {
                $stmt = $this->conn->query("SELECT COUNT(*) as count FROM events WHERE MONTH(date) = MONTH(CURRENT_DATE()) AND YEAR(date) = YEAR(CURRENT_DATE())");
                $eventsCount = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
            } catch (Exception $e) {}

            // 3. Pending Requests (toolbox contacts)
            $pendingRequests = 0;
            try {
                $stmt = $this->conn->query("SELECT COUNT(*) as count FROM toolbox_contacts WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)");
                $pendingRequests = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
            } catch (Exception $e) {}

            // 4. Pending Members (to approve)
            $stmt = $this->conn->query("SELECT COUNT(*) as count FROM users WHERE status = 'pending' AND role = 'member'");
            $pendingMembers = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

            echo json_encode([
                "success" => true,
                "total_members" => (int)$totalMembers,
                "events_this_month" => (int)$eventsCount,
                "pending_requests" => (int)$pendingRequests,
                "pending_members" => (int)$pendingMembers
            ]);
        } catch (Exception $e) {
            echo json_encode([
                "success" => true,
                "total_members" => 0,
                "events_this_month" => 0,
                "pending_requests" => 0,
                "pending_members" => 0
            ]);
        }
    }

    public function getRecentMembers() {
        if (!$this->isAdmin()) return;

        try {
            $stmt = $this->conn->query("SELECT id, name, company, email, status, avatar, created_at FROM users WHERE role = 'member' ORDER BY created_at DESC LIMIT 5");
            $members = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($members);
        } catch (Exception $e) {
            echo json_encode([]);
        }
    }

    public function getRecentRequests() {
        if (!$this->isAdmin()) return;

        try {
            // Use toolbox_contacts instead of old toolbox_requests
            $query = "SELECT c.id, t.name as service_name, u.name as user_name, c.points_used, c.contact_type as status, c.created_at 
                      FROM toolbox_contacts c 
                      JOIN users u ON c.user_id = u.id 
                      JOIN toolbox_tools t ON c.tool_id = t.id 
                      ORDER BY c.created_at DESC LIMIT 5";
            $stmt = $this->conn->query($query);
            $requests = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($requests);
        } catch (Exception $e) {
            echo json_encode([]);
        }
    }
}
?>
