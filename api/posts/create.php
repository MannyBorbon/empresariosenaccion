<?php
/**
 * API para crear posts
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';

// Verificar método
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "error" => "Método no permitido"]);
    exit;
}

$database = new Database();
$db = $database->getConnection();

// Obtener datos del post
$content = isset($_POST['content']) ? trim($_POST['content']) : '';
$visibility = isset($_POST['visibility']) ? $_POST['visibility'] : 'public';
$user_id = isset($_POST['user_id']) ? intval($_POST['user_id']) : 0;

// Validar
if (empty($content) && empty($_FILES['media'])) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "El contenido o media es requerido"]);
    exit;
}

if ($user_id <= 0) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Usuario inválido"]);
    exit;
}

try {
    $db->beginTransaction();
    
    // Insertar post
    $query = "INSERT INTO posts (user_id, content, visibility) VALUES (:user_id, :content, :visibility)";
    $stmt = $db->prepare($query);
    $stmt->bindParam(":user_id", $user_id);
    $stmt->bindParam(":content", $content);
    $stmt->bindParam(":visibility", $visibility);
    $stmt->execute();
    
    $post_id = $db->lastInsertId();
    
    // Procesar archivos de media
    $media = [];
    if (!empty($_FILES['media'])) {
        $upload_dir = '../../uploads/posts/' . $post_id . '/';
        
        // Crear directorio si no existe
        if (!file_exists($upload_dir)) {
            mkdir($upload_dir, 0777, true);
        }
        
        $files = $_FILES['media'];
        $file_count = is_array($files['name']) ? count($files['name']) : 1;
        
        for ($i = 0; $i < $file_count; $i++) {
            $name = is_array($files['name']) ? $files['name'][$i] : $files['name'];
            $tmp_name = is_array($files['tmp_name']) ? $files['tmp_name'][$i] : $files['tmp_name'];
            $type = is_array($files['type']) ? $files['type'][$i] : $files['type'];
            $size = is_array($files['size']) ? $files['size'][$i] : $files['size'];
            
            // Determinar tipo de media
            $media_type = strpos($type, 'video') !== false ? 'video' : 
                         (strpos($type, 'image') !== false ? 'image' : 'document');
            
            // Generar nombre único
            $extension = pathinfo($name, PATHINFO_EXTENSION);
            $new_name = uniqid() . '.' . $extension;
            $file_path = $upload_dir . $new_name;
            
            // Mover archivo
            if (move_uploaded_file($tmp_name, $file_path)) {
                $url = '/uploads/posts/' . $post_id . '/' . $new_name;
                
                // Insertar en base de datos
                $media_query = "INSERT INTO post_media (post_id, type, url, file_name, file_size, sort_order) 
                               VALUES (:post_id, :type, :url, :file_name, :file_size, :sort_order)";
                $media_stmt = $db->prepare($media_query);
                $media_stmt->bindParam(":post_id", $post_id);
                $media_stmt->bindParam(":type", $media_type);
                $media_stmt->bindParam(":url", $url);
                $media_stmt->bindParam(":file_name", $name);
                $media_stmt->bindParam(":file_size", $size);
                $media_stmt->bindParam(":sort_order", $i);
                $media_stmt->execute();
                
                $media[] = [
                    "type" => $media_type,
                    "url" => $url
                ];
            }
        }
    }
    
    $db->commit();
    
    // Obtener datos del usuario
    $user_query = "SELECT name, company, initials, avatar FROM users WHERE id = :id";
    $user_stmt = $db->prepare($user_query);
    $user_stmt->bindParam(":id", $user_id);
    $user_stmt->execute();
    $user = $user_stmt->fetch(PDO::FETCH_ASSOC);
    
    http_response_code(201);
    echo json_encode([
        "success" => true,
        "message" => "Post creado exitosamente",
        "post" => [
            "id" => $post_id,
            "content" => $content,
            "visibility" => $visibility,
            "media" => $media,
            "likes" => 0,
            "comments" => 0,
            "shares" => 0,
            "author" => $user,
            "createdAt" => date('c')
        ]
    ]);
    
} catch (Exception $e) {
    $db->rollBack();
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "error" => "Error al crear el post: " . $e->getMessage()
    ]);
}
?>
