<?php
class FeedController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getPosts() {
        $userId = $this->getUserIdFromToken(false); // Optional auth for public feed? Assuming members only for now

        $query = "SELECT p.*, u.name as author_name, u.avatar as author_avatar, u.company as author_company,
                    (SELECT COUNT(*) FROM post_likes WHERE post_id = p.id) as like_count,
                    (SELECT COUNT(*) FROM post_comments WHERE post_id = p.id) as comment_count,
                    (SELECT COUNT(*) FROM post_likes WHERE post_id = p.id AND user_id = :current_user) as is_liked
                  FROM posts p
                  JOIN users u ON p.user_id = u.id
                  WHERE p.status = 'active'
                  ORDER BY p.created_at DESC";

        $stmt = $this->conn->prepare($query);
        $current_user = $userId ? $userId : 0;
        $stmt->bindParam(':current_user', $current_user);
        $stmt->execute();

        $posts = [];
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            // Fetch media for each post
            $mediaQuery = "SELECT * FROM post_media WHERE post_id = :post_id ORDER BY sort_order";
            $mediaStmt = $this->conn->prepare($mediaQuery);
            $mediaStmt->bindParam(':post_id', $row['id']);
            $mediaStmt->execute();
            $row['media'] = $mediaStmt->fetchAll(PDO::FETCH_ASSOC);
            
            $posts[] = $row;
        }

        echo json_encode($posts);
    }

    public function createPost($data) {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        $query = "INSERT INTO posts (user_id, content, visibility) VALUES (:user_id, :content, :visibility)";
        $stmt = $this->conn->prepare($query);
        
        $content = htmlspecialchars(strip_tags($data['content']));
        $visibility = isset($data['visibility']) ? $data['visibility'] : 'public';

        $stmt->bindParam(':user_id', $userId);
        $stmt->bindParam(':content', $content);
        $stmt->bindParam(':visibility', $visibility);

        if ($stmt->execute()) {
            $postId = $this->conn->lastInsertId();
            
            // Handle Media if provided (Array of URLs or objects)
            if (!empty($data['media'])) {
                foreach ($data['media'] as $mediaItem) {
                    $mQuery = "INSERT INTO post_media (post_id, type, url) VALUES (:post_id, :type, :url)";
                    $mStmt = $this->conn->prepare($mQuery);
                    $mStmt->bindParam(':post_id', $postId);
                    $mStmt->bindParam(':type', $mediaItem['type']);
                    $mStmt->bindParam(':url', $mediaItem['url']);
                    $mStmt->execute();
                }
            }

            echo json_encode(array("message" => "Post created", "id" => $postId));
        } else {
            http_response_code(503);
            echo json_encode(array("message" => "Unable to create post"));
        }
    }

    public function likePost($data) {
        $userId = $this->getUserIdFromToken();
        if (!$userId) return;

        $postId = $data['post_id'];
        
        // Check if already liked
        $check = "SELECT id FROM post_likes WHERE post_id = :post_id AND user_id = :user_id";
        $stmt = $this->conn->prepare($check);
        $stmt->bindParam(':post_id', $postId);
        $stmt->bindParam(':user_id', $userId);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            // Unlike
            $query = "DELETE FROM post_likes WHERE post_id = :post_id AND user_id = :user_id";
        } else {
            // Like
            $query = "INSERT INTO post_likes (post_id, user_id) VALUES (:post_id, :user_id)";
        }
        
        $actionStmt = $this->conn->prepare($query);
        $actionStmt->bindParam(':post_id', $postId);
        $actionStmt->bindParam(':user_id', $userId);
        
        if ($actionStmt->execute()) {
             // Update count in posts table (optional normalization but good for performance)
             $countQuery = "UPDATE posts SET likes_count = (SELECT COUNT(*) FROM post_likes WHERE post_id = :post_id) WHERE id = :post_id";
             $cStmt = $this->conn->prepare($countQuery);
             $cStmt->bindParam(':post_id', $postId);
             $cStmt->execute();

             echo json_encode(array("message" => "Success"));
        } else {
            http_response_code(503);
             echo json_encode(array("message" => "Error processing like"));
        }
    }

    private function getUserIdFromToken($strict = true) {
        $headers = apache_request_headers();
        if (!isset($headers['Authorization'])) {
            if ($strict) {
                http_response_code(401);
                echo json_encode(array("message" => "Unauthorized"));
            }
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
        
        if ($strict) {
            http_response_code(401);
            echo json_encode(array("message" => "Invalid token"));
        }
        return null;
    }
}
?>
