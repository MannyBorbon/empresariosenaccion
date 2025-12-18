<?php
class PostController {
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
        
        $query = "SELECT id, name, avatar, company, title, is_toolbox_provider FROM users WHERE auth_token = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function getFeed() {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
        $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;
        $offset = ($page - 1) * $limit;

        $query = "SELECT p.*, 
                    u.name as author_name, u.avatar as author_avatar, u.company as author_company,
                    u.title as author_title, u.is_toolbox_provider as author_is_provider,
                    (SELECT COUNT(*) FROM post_likes WHERE post_id = p.id) as likes_count,
                    (SELECT COUNT(*) FROM post_comments WHERE post_id = p.id AND status = 'active') as comments_count,
                    (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.id AND user_id = ?) as user_liked
                  FROM posts p
                  JOIN users u ON p.user_id = u.id
                  WHERE p.status = 'active'
                  ORDER BY p.created_at DESC
                  LIMIT ? OFFSET ?";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$user['id'], $limit, $offset]);
        $posts = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get media for each post
        foreach ($posts as &$post) {
            $mediaQuery = "SELECT * FROM post_media WHERE post_id = ? ORDER BY sort_order";
            $mediaStmt = $this->conn->prepare($mediaQuery);
            $mediaStmt->execute([$post['id']]);
            $post['media'] = $mediaStmt->fetchAll(PDO::FETCH_ASSOC);
            $post['user_liked'] = (bool)$post['user_liked'];
        }

        // Get total count
        $countQuery = "SELECT COUNT(*) as total FROM posts WHERE status = 'active'";
        $countStmt = $this->conn->query($countQuery);
        $total = $countStmt->fetch(PDO::FETCH_ASSOC)['total'];

        echo json_encode([
            "success" => true,
            "posts" => $posts,
            "pagination" => [
                "page" => $page,
                "limit" => $limit,
                "total" => (int)$total,
                "pages" => ceil($total / $limit)
            ]
        ]);
    }

    public function createPost($data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (empty($data['content']) && empty($data['media'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "El post debe tener contenido o media"]);
            return;
        }

        try {
            $this->conn->beginTransaction();

            // Create post
            $query = "INSERT INTO posts (user_id, content, visibility) VALUES (?, ?, ?)";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([
                $user['id'],
                $data['content'] ?? '',
                $data['visibility'] ?? 'public'
            ]);
            $postId = $this->conn->lastInsertId();

            // Add media if present
            if (!empty($data['media']) && is_array($data['media'])) {
                $mediaQuery = "INSERT INTO post_media (post_id, type, url, file_name, sort_order) VALUES (?, ?, ?, ?, ?)";
                $mediaStmt = $this->conn->prepare($mediaQuery);
                
                foreach ($data['media'] as $index => $media) {
                    $mediaStmt->execute([
                        $postId,
                        $media['type'] ?? 'image',
                        $media['url'],
                        $media['filename'] ?? null,
                        $index
                    ]);
                }
            }

            // Award points for posting
            $this->awardPoints($user['id'], 5, 'post', $postId, 'Publicación creada');

            $this->conn->commit();

            // Return the created post
            $this->getPost($postId);

        } catch (Exception $e) {
            $this->conn->rollBack();
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al crear post: " . $e->getMessage()]);
        }
    }

    public function getPost($postId) {
        $user = $this->getUserFromToken();
        $userId = $user ? $user['id'] : 0;

        $query = "SELECT p.*, 
                    u.name as author_name, u.avatar as author_avatar, u.company as author_company,
                    u.title as author_title, u.is_toolbox_provider as author_is_provider,
                    (SELECT COUNT(*) FROM post_likes WHERE post_id = p.id) as likes_count,
                    (SELECT COUNT(*) FROM post_comments WHERE post_id = p.id AND status = 'active') as comments_count,
                    (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.id AND user_id = ?) as user_liked
                  FROM posts p
                  JOIN users u ON p.user_id = u.id
                  WHERE p.id = ? AND p.status = 'active'";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$userId, $postId]);
        $post = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$post) {
            http_response_code(404);
            echo json_encode(["success" => false, "message" => "Post no encontrado"]);
            return;
        }

        // Get media
        $mediaQuery = "SELECT * FROM post_media WHERE post_id = ? ORDER BY sort_order";
        $mediaStmt = $this->conn->prepare($mediaQuery);
        $mediaStmt->execute([$postId]);
        $post['media'] = $mediaStmt->fetchAll(PDO::FETCH_ASSOC);
        $post['user_liked'] = (bool)$post['user_liked'];

        echo json_encode(["success" => true, "post" => $post]);
    }

    public function likePost($postId) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        // Check if already liked
        $checkQuery = "SELECT id FROM post_likes WHERE post_id = ? AND user_id = ?";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$postId, $user['id']]);
        
        if ($checkStmt->fetch()) {
            // Unlike
            $deleteQuery = "DELETE FROM post_likes WHERE post_id = ? AND user_id = ?";
            $deleteStmt = $this->conn->prepare($deleteQuery);
            $deleteStmt->execute([$postId, $user['id']]);
            
            $updateQuery = "UPDATE posts SET likes_count = likes_count - 1 WHERE id = ?";
            $updateStmt = $this->conn->prepare($updateQuery);
            $updateStmt->execute([$postId]);
            
            echo json_encode(["success" => true, "liked" => false, "message" => "Like removido"]);
        } else {
            // Like
            $insertQuery = "INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)";
            $insertStmt = $this->conn->prepare($insertQuery);
            $insertStmt->execute([$postId, $user['id']]);
            
            $updateQuery = "UPDATE posts SET likes_count = likes_count + 1 WHERE id = ?";
            $updateStmt = $this->conn->prepare($updateQuery);
            $updateStmt->execute([$postId]);
            
            // Notify post owner
            $this->createNotification($postId, $user['id'], 'like');
            
            echo json_encode(["success" => true, "liked" => true, "message" => "Like agregado"]);
        }
    }

    public function getComments($postId) {
        $query = "SELECT c.*, u.name, u.avatar, u.company, u.is_toolbox_provider
                  FROM post_comments c
                  JOIN users u ON c.user_id = u.id
                  WHERE c.post_id = ? AND c.status = 'active' AND c.parent_id IS NULL
                  ORDER BY c.created_at ASC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$postId]);
        $comments = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get replies for each comment
        foreach ($comments as &$comment) {
            $replyQuery = "SELECT c.*, u.name, u.avatar, u.company, u.is_toolbox_provider
                          FROM post_comments c
                          JOIN users u ON c.user_id = u.id
                          WHERE c.parent_id = ? AND c.status = 'active'
                          ORDER BY c.created_at ASC";
            $replyStmt = $this->conn->prepare($replyQuery);
            $replyStmt->execute([$comment['id']]);
            $comment['replies'] = $replyStmt->fetchAll(PDO::FETCH_ASSOC);
        }

        echo json_encode(["success" => true, "comments" => $comments]);
    }

    public function addComment($postId, $data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (empty($data['content'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "El comentario no puede estar vacío"]);
            return;
        }

        $query = "INSERT INTO post_comments (post_id, user_id, parent_id, content) VALUES (?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([
            $postId,
            $user['id'],
            $data['parent_id'] ?? null,
            $data['content']
        ]);
        $commentId = $this->conn->lastInsertId();

        // Update comment count
        $updateQuery = "UPDATE posts SET comments_count = comments_count + 1 WHERE id = ?";
        $updateStmt = $this->conn->prepare($updateQuery);
        $updateStmt->execute([$postId]);

        // Notify post owner
        $this->createNotification($postId, $user['id'], 'comment');

        // Award points
        $this->awardPoints($user['id'], 2, 'post', $commentId, 'Comentario agregado');

        // Get the created comment
        $getQuery = "SELECT c.*, u.name, u.avatar, u.company, u.is_toolbox_provider
                     FROM post_comments c
                     JOIN users u ON c.user_id = u.id
                     WHERE c.id = ?";
        $getStmt = $this->conn->prepare($getQuery);
        $getStmt->execute([$commentId]);
        $comment = $getStmt->fetch(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "comment" => $comment]);
    }

    public function deletePost($postId) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        // Check ownership
        $checkQuery = "SELECT user_id FROM posts WHERE id = ?";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$postId]);
        $post = $checkStmt->fetch(PDO::FETCH_ASSOC);

        if (!$post || $post['user_id'] != $user['id']) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "No tienes permiso para eliminar este post"]);
            return;
        }

        $query = "UPDATE posts SET status = 'deleted' WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$postId]);

        echo json_encode(["success" => true, "message" => "Post eliminado"]);
    }

    private function awardPoints($userId, $amount, $source, $referenceId, $description) {
        // Get current balance
        $balanceQuery = "SELECT points FROM users WHERE id = ?";
        $balanceStmt = $this->conn->prepare($balanceQuery);
        $balanceStmt->execute([$userId]);
        $currentPoints = $balanceStmt->fetch(PDO::FETCH_ASSOC)['points'] ?? 0;
        
        $newBalance = $currentPoints + $amount;

        // Update user points
        $updateQuery = "UPDATE users SET points = ?, total_points_earned = total_points_earned + ? WHERE id = ?";
        $updateStmt = $this->conn->prepare($updateQuery);
        $updateStmt->execute([$newBalance, $amount, $userId]);

        // Record transaction
        $transQuery = "INSERT INTO points_transactions (user_id, amount, type, source, reference_id, reference_type, description, balance_after) 
                       VALUES (?, ?, 'earned', ?, ?, ?, ?, ?)";
        $transStmt = $this->conn->prepare($transQuery);
        $transStmt->execute([$userId, $amount, $source, $referenceId, $source, $description, $newBalance]);
    }

    private function createNotification($postId, $actorId, $type) {
        // Get post owner
        $postQuery = "SELECT user_id FROM posts WHERE id = ?";
        $postStmt = $this->conn->prepare($postQuery);
        $postStmt->execute([$postId]);
        $post = $postStmt->fetch(PDO::FETCH_ASSOC);

        if (!$post || $post['user_id'] == $actorId) return; // Don't notify yourself

        // Get actor name
        $actorQuery = "SELECT name FROM users WHERE id = ?";
        $actorStmt = $this->conn->prepare($actorQuery);
        $actorStmt->execute([$actorId]);
        $actor = $actorStmt->fetch(PDO::FETCH_ASSOC);

        $title = $type === 'like' ? 'Nuevo like' : 'Nuevo comentario';
        $message = $type === 'like' 
            ? "{$actor['name']} le dio like a tu publicación"
            : "{$actor['name']} comentó en tu publicación";

        $query = "INSERT INTO notifications (user_id, type, title, message, link) VALUES (?, ?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$post['user_id'], $type, $title, $message, "/post/$postId"]);
    }
}
?>
