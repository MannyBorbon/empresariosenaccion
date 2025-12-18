<?php
/**
 * API de Recursos - Admin
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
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
    case 'DELETE':
        handleDelete($db);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function handleGet($db) {
    try {
        // Check if resources table exists
        $tableCheck = $db->query("SHOW TABLES LIKE 'resources'");
        if ($tableCheck->rowCount() === 0) {
            // Create table if not exists
            $db->exec("CREATE TABLE IF NOT EXISTS resources (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                type ENUM('document', 'image', 'video', 'link') DEFAULT 'document',
                category VARCHAR(100) DEFAULT 'general',
                url TEXT,
                file_path TEXT,
                file_size INT DEFAULT 0,
                uploaded_by INT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )");
        }

        $category = isset($_GET['category']) ? $_GET['category'] : null;
        $type = isset($_GET['type']) ? $_GET['type'] : null;

        $query = "SELECT * FROM resources WHERE 1=1";
        $params = [];

        if ($category) {
            $query .= " AND category = :category";
            $params[':category'] = $category;
        }

        if ($type) {
            $query .= " AND type = :type";
            $params[':type'] = $type;
        }

        $query .= " ORDER BY created_at DESC";

        $stmt = $db->prepare($query);
        foreach ($params as $key => $value) {
            $stmt->bindValue($key, $value);
        }
        $stmt->execute();
        $resources = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            "success" => true,
            "resources" => $resources
        ]);

    } catch(PDOException $e) {
        echo json_encode([
            "success" => true,
            "resources" => []
        ]);
    }
}

function handlePost($db) {
    $data = json_decode(file_get_contents("php://input"));

    if (empty($data->name)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Nombre es requerido"]);
        return;
    }

    try {
        $query = "INSERT INTO resources (name, type, category, url, file_path, file_size, uploaded_by) 
                  VALUES (:name, :type, :category, :url, :file_path, :file_size, :uploaded_by)";

        $stmt = $db->prepare($query);
        $stmt->bindValue(':name', $data->name);
        $stmt->bindValue(':type', $data->type ?? 'document');
        $stmt->bindValue(':category', $data->category ?? 'general');
        $stmt->bindValue(':url', $data->url ?? null);
        $stmt->bindValue(':file_path', $data->file_path ?? null);
        $stmt->bindValue(':file_size', $data->file_size ?? 0);
        $stmt->bindValue(':uploaded_by', $data->uploaded_by ?? null);

        $stmt->execute();

        echo json_encode([
            "success" => true,
            "message" => "Recurso creado exitosamente",
            "id" => $db->lastInsertId()
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al crear recurso: " . $e->getMessage()
        ]);
    }
}

function handleDelete($db) {
    // Get ID from URL path or query string
    $uri = $_SERVER['REQUEST_URI'];
    $id = null;
    
    // Try to get from path like /admin/resources/123
    if (preg_match('/\/resources\/(\d+)/', $uri, $matches)) {
        $id = (int)$matches[1];
    }
    
    // Fallback to query string
    if (!$id && isset($_GET['id'])) {
        $id = (int)$_GET['id'];
    }

    if (!$id) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID es requerido"]);
        return;
    }

    try {
        // Get file path before deleting
        $getQuery = "SELECT file_path FROM resources WHERE id = :id";
        $getStmt = $db->prepare($getQuery);
        $getStmt->bindValue(':id', $id);
        $getStmt->execute();
        $resource = $getStmt->fetch(PDO::FETCH_ASSOC);

        // Delete from database
        $query = "DELETE FROM resources WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->execute();

        // Try to delete file if exists
        if ($resource && $resource['file_path']) {
            $filePath = $_SERVER['DOCUMENT_ROOT'] . '/' . $resource['file_path'];
            if (file_exists($filePath)) {
                unlink($filePath);
            }
        }

        echo json_encode([
            "success" => true,
            "message" => "Recurso eliminado exitosamente"
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al eliminar recurso: " . $e->getMessage()
        ]);
    }
}
?>
