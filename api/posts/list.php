<?php
/**
 * API para listar posts
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET");

include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

// Parámetros de paginación
$page = isset($_GET['page']) ? intval($_GET['page']) : 1;
$limit = isset($_GET['limit']) ? intval($_GET['limit']) : 10;
$offset = ($page - 1) * $limit;

// Filtros opcionales
$user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : null;
$visibility = isset($_GET['visibility']) ? $_GET['visibility'] : null;

try {
    // Construir query
    $where = ["p.status = 'active'"];
    $params = [];
    
    if ($user_id) {
        $where[] = "p.user_id = :user_id";
        $params[':user_id'] = $user_id;
    }
    
    if ($visibility) {
        $where[] = "p.visibility = :visibility";
        $params[':visibility'] = $visibility;
    }
    
    $where_clause = implode(' AND ', $where);
    
    // Query principal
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
    
    $posts = [];
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        // Obtener media del post
        $media_query = "SELECT type, url FROM post_media WHERE post_id = :post_id ORDER BY sort_order";
        $media_stmt = $db->prepare($media_query);
        $media_stmt->bindParam(':post_id', $row['id']);
        $media_stmt->execute();
        $media = $media_stmt->fetchAll(PDO::FETCH_ASSOC);
        
        $posts[] = [
            'id' => $row['id'],
            'content' => $row['content'],
            'visibility' => $row['visibility'],
            'likes' => $row['likes_count'],
            'comments' => $row['comments_count'],
            'shares' => $row['shares_count'],
            'createdAt' => $row['created_at'],
            'media' => $media,
            'author' => [
                'id' => $row['author_id'],
                'name' => $row['author_name'],
                'company' => $row['author_company'],
                'initials' => $row['author_initials'],
                'avatar' => $row['author_avatar']
            ]
        ];
    }
    
    // Contar total
    $count_query = "SELECT COUNT(*) as total FROM posts p WHERE $where_clause";
    $count_stmt = $db->prepare($count_query);
    foreach ($params as $key => $value) {
        $count_stmt->bindValue($key, $value);
    }
    $count_stmt->execute();
    $total = $count_stmt->fetch(PDO::FETCH_ASSOC)['total'];
    
    http_response_code(200);
    echo json_encode([
        "success" => true,
        "posts" => $posts,
        "pagination" => [
            "page" => $page,
            "limit" => $limit,
            "total" => intval($total),
            "pages" => ceil($total / $limit)
        ]
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "error" => "Error al obtener posts: " . $e->getMessage()
    ]);
}
?>
