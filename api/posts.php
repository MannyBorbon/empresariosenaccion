<?php
/**
 * API de Posts/Feed
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        handleGet($db);
        break;
    case 'POST':
        handlePost($db);
        break;
    case 'PUT':
        handlePut($db);
        break;
    case 'DELETE':
        handleDelete($db);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function handleGet($db) {
    $page = isset($_GET['page']) ? intval($_GET['page']) : 1;
    $limit = isset($_GET['limit']) ? intval($_GET['limit']) : 10;
    $offset = ($page - 1) * $limit;
    $user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : null;

    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'posts'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "posts" => []]);
            return;
        }

        $where = ["p.status = 'active'"];
        $params = [];
        
        if ($user_id) {
            $where[] = "p.user_id = :user_id";
            $params[':user_id'] = $user_id;
        }
        
        $where_clause = implode(' AND ', $where);
        
        $query = "SELECT 
                    p.id, p.content, p.visibility, p.likes_count, p.comments_count, p.shares_count, p.created_at,
                    u.id as author_id, u.name as author_name, u.company as author_company, 
                    u.initials as author_initials, u.avatar as author_avatar
                  FROM posts p
                  JOIN users u ON p.user_id = u.id
                  WHERE $where_clause
                  ORDER BY p.created_at DESC
                  LIMIT :limit OFFSET :offset";
        
        $stmt = $db->prepare($query);
        foreach ($params as $key => $value) {
            $stmt->bindValue($key, $value);
        }
        $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
        $stmt->execute();
        
        $posts = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Get media for each post
        foreach ($posts as &$post) {
            $mediaQuery = "SELECT id, url, type FROM post_media WHERE post_id = :post_id";
            $mediaStmt = $db->prepare($mediaQuery);
            $mediaStmt->bindValue(':post_id', $post['id']);
            $mediaStmt->execute();
            $post['media'] = $mediaStmt->fetchAll(PDO::FETCH_ASSOC);
        }

        echo json_encode([
            "success" => true,
            "posts" => $posts,
            "page" => $page,
            "limit" => $limit
        ]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "posts" => []]);
    }
}

function handlePost($db) {
    $data = json_decode(file_get_contents("php://input"));
    
    // Get user from token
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
        echo json_encode(["success" => false, "error" => "No autorizado"]);
        return;
    }

    // Get user from auth_token in users table
    $userId = null;
    try {
        $stmt = $db->prepare("SELECT id FROM users WHERE auth_token = :token LIMIT 1");
        $stmt->bindValue(':token', $token);
        $stmt->execute();
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($user) {
            $userId = $user['id'];
        }
    } catch(PDOException $e) {
        // Error getting user
    }

    if (!$userId && isset($data->user_id)) {
        $userId = $data->user_id;
    }

    if (!$userId) {
        http_response_code(401);
        echo json_encode(["success" => false, "error" => "Usuario no encontrado"]);
        return;
    }

    if (empty($data->content) && empty($data->media)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Contenido o media requerido"]);
        return;
    }

    try {
        // Create posts table if not exists
        $db->exec("CREATE TABLE IF NOT EXISTS posts (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            content TEXT,
            visibility ENUM('public', 'connections', 'private') DEFAULT 'public',
            likes_count INT DEFAULT 0,
            comments_count INT DEFAULT 0,
            shares_count INT DEFAULT 0,
            status ENUM('active', 'deleted') DEFAULT 'active',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");

        $db->exec("CREATE TABLE IF NOT EXISTS post_media (
            id INT AUTO_INCREMENT PRIMARY KEY,
            post_id INT NOT NULL,
            url VARCHAR(500),
            type ENUM('image', 'video', 'document') DEFAULT 'image',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");

        $query = "INSERT INTO posts (user_id, content, visibility) VALUES (:user_id, :content, :visibility)";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':user_id', $userId);
        $stmt->bindValue(':content', $data->content ?? '');
        $stmt->bindValue(':visibility', $data->visibility ?? 'public');
        $stmt->execute();
        
        $postId = $db->lastInsertId();

        // Insert media if any
        if (!empty($data->media) && is_array($data->media)) {
            $mediaQuery = "INSERT INTO post_media (post_id, url, type) VALUES (:post_id, :url, :type)";
            $mediaStmt = $db->prepare($mediaQuery);
            
            foreach ($data->media as $media) {
                $mediaStmt->bindValue(':post_id', $postId);
                $mediaStmt->bindValue(':url', $media->url ?? $media);
                $mediaStmt->bindValue(':type', $media->type ?? 'image');
                $mediaStmt->execute();
            }
        }

        echo json_encode([
            "success" => true,
            "message" => "Post creado exitosamente",
            "id" => $postId
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "error" => "Error al crear post: " . $e->getMessage()]);
    }
}

function handlePut($db) {
    $data = json_decode(file_get_contents("php://input"));
    
    // Handle like action
    if (isset($data->action) && $data->action === 'like') {
        try {
            $query = "UPDATE posts SET likes_count = likes_count + 1 WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindValue(':id', $data->post_id ?? $data->id);
            $stmt->execute();
            
            echo json_encode(["success" => true, "message" => "Like agregado"]);
        } catch(PDOException $e) {
            echo json_encode(["success" => false, "error" => $e->getMessage()]);
        }
        return;
    }

    echo json_encode(["success" => false, "error" => "Acción no válida"]);
}

function handleDelete($db) {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    
    if (!$id) {
        $data = json_decode(file_get_contents("php://input"));
        $id = $data->id ?? null;
    }

    if (!$id) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID requerido"]);
        return;
    }

    try {
        $query = "UPDATE posts SET status = 'deleted' WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Post eliminado"]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>
