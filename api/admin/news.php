<?php
/**
 * API de Gestión de Noticias - Admin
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

include_once '../config/database.php';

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
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    $status = isset($_GET['status']) ? $_GET['status'] : null;
    
    try {
        if ($id) {
            $query = "SELECT n.*, u.name as author_name 
                      FROM news n 
                      LEFT JOIN users u ON n.author_id = u.id 
                      WHERE n.id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindValue(':id', $id);
            $stmt->execute();
            $news = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($news) {
                http_response_code(200);
                echo json_encode(["success" => true, "news" => $news]);
            } else {
                http_response_code(404);
                echo json_encode(["success" => false, "error" => "Noticia no encontrada"]);
            }
            return;
        }
        
        $query = "SELECT n.*, u.name as author_name 
                  FROM news n 
                  LEFT JOIN users u ON n.author_id = u.id 
                  WHERE 1=1";
        
        if ($status) {
            $query .= " AND n.status = :status";
        }
        
        $query .= " ORDER BY n.created_at DESC";
        
        $stmt = $db->prepare($query);
        if ($status) {
            $stmt->bindValue(':status', $status);
        }
        $stmt->execute();
        
        $news = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "news" => $news,
            "total" => count($news)
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al obtener noticias: " . $e->getMessage()
        ]);
    }
}

function handlePost($db) {
    $data = json_decode(file_get_contents("php://input"));
    
    if (empty($data->title)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Título es requerido"]);
        return;
    }
    
    try {
        $query = "INSERT INTO news (title, content, excerpt, image, category, author_id, status, published_at)
                  VALUES (:title, :content, :excerpt, :image, :category, :author_id, :status, :published_at)";
        
        $publishedAt = ($data->status ?? 'draft') === 'published' ? date('Y-m-d H:i:s') : null;
        
        $stmt = $db->prepare($query);
        $stmt->bindValue(':title', $data->title);
        $stmt->bindValue(':content', $data->content ?? null);
        $stmt->bindValue(':excerpt', $data->excerpt ?? null);
        $stmt->bindValue(':image', $data->image ?? null);
        $stmt->bindValue(':category', $data->category ?? 'Anuncio');
        $stmt->bindValue(':author_id', $data->author_id ?? null);
        $stmt->bindValue(':status', $data->status ?? 'draft');
        $stmt->bindValue(':published_at', $publishedAt);
        
        $stmt->execute();
        $newId = $db->lastInsertId();
        
        http_response_code(201);
        echo json_encode([
            "success" => true,
            "message" => "Noticia creada exitosamente",
            "id" => $newId
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al crear noticia: " . $e->getMessage()
        ]);
    }
}

function handlePut($db) {
    $data = json_decode(file_get_contents("php://input"));
    
    if (empty($data->id)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID es requerido"]);
        return;
    }
    
    try {
        // Si solo es cambio de status
        if (isset($data->action) && $data->action === 'toggle_status') {
            $query = "UPDATE news SET 
                      status = IF(status = 'published', 'draft', 'published'),
                      published_at = IF(status = 'draft', NOW(), published_at)
                      WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindValue(':id', $data->id);
            $stmt->execute();
            
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Estado actualizado exitosamente"
            ]);
            return;
        }
        
        $publishedAt = ($data->status ?? 'draft') === 'published' ? date('Y-m-d H:i:s') : null;
        
        $query = "UPDATE news SET 
                  title = :title,
                  content = :content,
                  excerpt = :excerpt,
                  image = :image,
                  category = :category,
                  status = :status,
                  published_at = COALESCE(:published_at, published_at)
                  WHERE id = :id";
        
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $data->id);
        $stmt->bindValue(':title', $data->title);
        $stmt->bindValue(':content', $data->content ?? null);
        $stmt->bindValue(':excerpt', $data->excerpt ?? null);
        $stmt->bindValue(':image', $data->image ?? null);
        $stmt->bindValue(':category', $data->category ?? 'Anuncio');
        $stmt->bindValue(':status', $data->status ?? 'draft');
        $stmt->bindValue(':published_at', $publishedAt);
        
        $stmt->execute();
        
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "message" => "Noticia actualizada exitosamente"
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al actualizar noticia: " . $e->getMessage()
        ]);
    }
}

function handleDelete($db) {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    
    if (!$id) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID es requerido"]);
        return;
    }
    
    try {
        $query = "DELETE FROM news WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Noticia eliminada exitosamente"
            ]);
        } else {
            http_response_code(404);
            echo json_encode([
                "success" => false,
                "error" => "Noticia no encontrada"
            ]);
        }
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al eliminar noticia: " . $e->getMessage()
        ]);
    }
}
?>
