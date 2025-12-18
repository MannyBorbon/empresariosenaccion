<?php
class ProfileController {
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
        
        $query = "SELECT * FROM users WHERE auth_token = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function getProfile($userId = null) {
        $currentUser = $this->getUserFromToken();
        
        if (!$userId && !$currentUser) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $targetId = $userId ?? $currentUser['id'];

        $query = "SELECT id, email, name, company, avatar, cover_photo, initials, title, headline, bio, 
                         location, phone, website, linkedin, facebook, instagram, industry, 
                         member_since, connections, referral_code, plan, status, points,
                         is_toolbox_provider, toolbox_service_category, total_referrals, total_points_earned,
                         created_at
                  FROM users WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$targetId]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user) {
            http_response_code(404);
            echo json_encode(["success" => false, "message" => "Usuario no encontrado"]);
            return;
        }

        // Get skills
        $skillsQuery = "SELECT skill FROM user_skills WHERE user_id = ?";
        $skillsStmt = $this->conn->prepare($skillsQuery);
        $skillsStmt->execute([$targetId]);
        $user['skills'] = $skillsStmt->fetchAll(PDO::FETCH_COLUMN);

        // Get badges
        $badgesQuery = "SELECT badge_type, badge_name, description, icon, earned_at FROM user_badges WHERE user_id = ?";
        $badgesStmt = $this->conn->prepare($badgesQuery);
        $badgesStmt->execute([$targetId]);
        $user['badges'] = $badgesStmt->fetchAll(PDO::FETCH_ASSOC);

        // Get achievements
        $achievementsQuery = "SELECT achievement, date_earned FROM user_achievements WHERE user_id = ? ORDER BY date_earned DESC LIMIT 5";
        $achievementsStmt = $this->conn->prepare($achievementsQuery);
        $achievementsStmt->execute([$targetId]);
        $user['achievements'] = $achievementsStmt->fetchAll(PDO::FETCH_ASSOC);

        // Get post count
        $postCountQuery = "SELECT COUNT(*) as count FROM posts WHERE user_id = ? AND status = 'active'";
        $postCountStmt = $this->conn->prepare($postCountQuery);
        $postCountStmt->execute([$targetId]);
        $user['posts_count'] = $postCountStmt->fetch(PDO::FETCH_ASSOC)['count'];

        // Get connection count
        $connCountQuery = "SELECT COUNT(*) as count FROM connections WHERE (user_id = ? OR connected_user_id = ?) AND status = 'accepted'";
        $connCountStmt = $this->conn->prepare($connCountQuery);
        $connCountStmt->execute([$targetId, $targetId]);
        $user['connections_count'] = $connCountStmt->fetch(PDO::FETCH_ASSOC)['count'];

        // Check if current user is connected (if viewing another profile)
        if ($currentUser && $currentUser['id'] != $targetId) {
            $connQuery = "SELECT status FROM connections WHERE 
                         (user_id = ? AND connected_user_id = ?) OR (user_id = ? AND connected_user_id = ?)";
            $connStmt = $this->conn->prepare($connQuery);
            $connStmt->execute([$currentUser['id'], $targetId, $targetId, $currentUser['id']]);
            $connection = $connStmt->fetch(PDO::FETCH_ASSOC);
            $user['connection_status'] = $connection ? $connection['status'] : null;
            $user['is_own_profile'] = false;
        } else {
            $user['is_own_profile'] = true;
        }

        // If toolbox provider, get provider info
        if ($user['is_toolbox_provider']) {
            $providerQuery = "SELECT service_description, discount_percentage, rating, total_services, verified_at 
                             FROM toolbox_providers WHERE user_id = ? AND status = 'active'";
            $providerStmt = $this->conn->prepare($providerQuery);
            $providerStmt->execute([$targetId]);
            $user['provider_info'] = $providerStmt->fetch(PDO::FETCH_ASSOC);
        }

        echo json_encode(["success" => true, "user" => $user]);
    }

    public function updateProfile($data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $allowedFields = ['name', 'company', 'title', 'headline', 'bio', 'location', 'phone', 
                         'website', 'linkedin', 'facebook', 'instagram', 'industry'];
        
        $updates = [];
        $params = [];
        
        foreach ($allowedFields as $field) {
            if (isset($data[$field])) {
                $updates[] = "$field = ?";
                $params[] = $data[$field];
            }
        }

        if (empty($updates)) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "No hay datos para actualizar"]);
            return;
        }

        $params[] = $user['id'];
        $query = "UPDATE users SET " . implode(', ', $updates) . " WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        
        if ($stmt->execute($params)) {
            $this->getProfile();
        } else {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al actualizar perfil"]);
        }
    }

    public function updateAvatar($url) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $query = "UPDATE users SET avatar = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        
        if ($stmt->execute([$url, $user['id']])) {
            echo json_encode(["success" => true, "avatar" => $url]);
        } else {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al actualizar avatar"]);
        }
    }

    public function updateCover($url) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $query = "UPDATE users SET cover_photo = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        
        if ($stmt->execute([$url, $user['id']])) {
            echo json_encode(["success" => true, "cover_photo" => $url]);
        } else {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al actualizar portada"]);
        }
    }

    public function updateSkills($data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (!isset($data['skills']) || !is_array($data['skills'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Skills inválidos"]);
            return;
        }

        try {
            $this->conn->beginTransaction();

            // Delete existing skills
            $deleteQuery = "DELETE FROM user_skills WHERE user_id = ?";
            $deleteStmt = $this->conn->prepare($deleteQuery);
            $deleteStmt->execute([$user['id']]);

            // Insert new skills
            $insertQuery = "INSERT INTO user_skills (user_id, skill) VALUES (?, ?)";
            $insertStmt = $this->conn->prepare($insertQuery);
            
            foreach ($data['skills'] as $skill) {
                if (!empty(trim($skill))) {
                    $insertStmt->execute([$user['id'], trim($skill)]);
                }
            }

            $this->conn->commit();
            echo json_encode(["success" => true, "skills" => $data['skills']]);
        } catch (Exception $e) {
            $this->conn->rollBack();
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al actualizar skills"]);
        }
    }

    public function getUserPosts($userId) {
        $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
        $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;
        $offset = ($page - 1) * $limit;

        $currentUser = $this->getUserFromToken();
        $currentUserId = $currentUser ? $currentUser['id'] : 0;

        $query = "SELECT p.*, 
                    u.name as author_name, u.avatar as author_avatar, u.company as author_company,
                    u.title as author_title, u.is_toolbox_provider as author_is_provider,
                    (SELECT COUNT(*) FROM post_likes WHERE post_id = p.id) as likes_count,
                    (SELECT COUNT(*) FROM post_comments WHERE post_id = p.id AND status = 'active') as comments_count,
                    (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.id AND user_id = ?) as user_liked
                  FROM posts p
                  JOIN users u ON p.user_id = u.id
                  WHERE p.user_id = ? AND p.status = 'active'
                  ORDER BY p.created_at DESC
                  LIMIT ? OFFSET ?";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$currentUserId, $userId, $limit, $offset]);
        $posts = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get media for each post
        foreach ($posts as &$post) {
            $mediaQuery = "SELECT * FROM post_media WHERE post_id = ? ORDER BY sort_order";
            $mediaStmt = $this->conn->prepare($mediaQuery);
            $mediaStmt->execute([$post['id']]);
            $post['media'] = $mediaStmt->fetchAll(PDO::FETCH_ASSOC);
            $post['user_liked'] = (bool)$post['user_liked'];
        }

        echo json_encode(["success" => true, "posts" => $posts]);
    }
}
?>
