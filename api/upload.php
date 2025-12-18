<?php
/**
 * API de Upload de Archivos
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once 'controllers/UploadController.php';

$method = $_SERVER['REQUEST_METHOD'];
$controller = new UploadController();

switch($method) {
    case 'POST':
        $controller->upload();
        break;
    case 'DELETE':
        handleDelete();
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function handleDelete() {
    $data = json_decode(file_get_contents("php://input"));
    
    if (empty($data->path)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Path es requerido"]);
        return;
    }
    
    // Security: only allow deleting from assets folder
    $path = $data->path;
    if (strpos($path, '..') !== false) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Path inválido"]);
        return;
    }
    
    // Convert URL to file path
    $filePath = $_SERVER['DOCUMENT_ROOT'] . parse_url($path, PHP_URL_PATH);
    
    if (file_exists($filePath) && is_file($filePath)) {
        if (unlink($filePath)) {
            echo json_encode(["success" => true, "message" => "Archivo eliminado"]);
        } else {
            http_response_code(500);
            echo json_encode(["success" => false, "error" => "No se pudo eliminar el archivo"]);
        }
    } else {
        echo json_encode(["success" => true, "message" => "Archivo no existe"]);
    }
}
?>
