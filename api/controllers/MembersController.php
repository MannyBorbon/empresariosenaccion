<?php
class MembersController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getAll() {
        if (!$this->isAdmin()) return;

        $status = isset($_GET['status']) ? $_GET['status'] : 'all';
        $search = isset($_GET['search']) ? $_GET['search'] : '';
        $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
        $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;
        $offset = ($page - 1) * $limit;

        $whereClause = "WHERE role = 'member'";
        
        if ($status !== 'all') {
            $whereClause .= " AND status = '" . $status . "'";
        }
        
        if ($search) {
            $whereClause .= " AND (name LIKE '%" . $search . "%' OR email LIKE '%" . $search . "%' OR company LIKE '%" . $search . "%')";
        }

        // Get total count
        $countQuery = "SELECT COUNT(*) as total FROM users " . $whereClause;
        $totalCount = $this->conn->query($countQuery)->fetch(PDO::FETCH_ASSOC)['total'];
        $totalPages = ceil($totalCount / $limit);
        
        $query = "SELECT id, name, email, phone, company, industry, avatar, status, plan, points, connections, referred_by, created_at FROM users " . $whereClause . " ORDER BY created_at DESC LIMIT " . $limit . " OFFSET " . $offset;

        $stmt = $this->conn->query($query);
        $members = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Get referral counts
        foreach ($members as &$member) {
            $refStmt = $this->conn->prepare("SELECT COUNT(*) as count FROM users WHERE referred_by = :id");
            $refStmt->bindParam(':id', $member['id']);
            $refStmt->execute();
            $member['referrals'] = $refStmt->fetch(PDO::FETCH_ASSOC)['count'];
        }
        
        echo json_encode([
            "members" => $members,
            "page" => $page,
            "totalPages" => $totalPages,
            "total" => $totalCount
        ]);
    }

    public function getStats() {
        if (!$this->isAdmin()) return;

        $total = $this->conn->query("SELECT COUNT(*) as count FROM users WHERE role = 'member'")->fetch(PDO::FETCH_ASSOC)['count'];
        $active = $this->conn->query("SELECT COUNT(*) as count FROM users WHERE role = 'member' AND status = 'active'")->fetch(PDO::FETCH_ASSOC)['count'];
        $pending = $this->conn->query("SELECT COUNT(*) as count FROM users WHERE role = 'member' AND status = 'pending'")->fetch(PDO::FETCH_ASSOC)['count'];
        $inactive = $this->conn->query("SELECT COUNT(*) as count FROM users WHERE role = 'member' AND status = 'inactive'")->fetch(PDO::FETCH_ASSOC)['count'];

        echo json_encode([
            "success" => true,
            "total" => (int)$total,
            "active" => (int)$active,
            "pending" => (int)$pending,
            "inactive" => (int)$inactive
        ]);
    }

    public function updateStatus($data) {
        if (!$this->isAdmin()) return;
        
        $id = $data['id'];
        $status = $data['status'];
        
        $stmt = $this->conn->prepare("UPDATE users SET status = :status WHERE id = :id");
        $stmt->bindParam(':status', $status);
        $stmt->bindParam(':id', $id);
        
        if ($stmt->execute()) {
            echo json_encode(["message" => "Member status updated", "success" => true]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to update member", "success" => false]);
        }
    }

    private function isAdmin() {
        $headers = apache_request_headers();
        if (!isset($headers['Authorization'])) {
            http_response_code(401);
            echo json_encode(array("message" => "Unauthorized"));
            return false;
        }
        $token = str_replace('Bearer ', '', $headers['Authorization']);
        
        $query = "SELECT role FROM users WHERE auth_token = :token LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':token', $token);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            if ($row['role'] === 'admin') return true;
        }
        
        http_response_code(403);
        echo json_encode(array("message" => "Forbidden"));
        return false;
    }
}
?>
