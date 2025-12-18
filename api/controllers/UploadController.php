<?php
class UploadController {
    
    private $baseUploadPath = '../assets/';
    private $allowedImageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    private $allowedVideoTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
    private $allowedDocTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    public function upload() {
        if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "No file uploaded or upload error"]);
            return;
        }

        $file = $_FILES['file'];
        $category = isset($_POST['category']) ? $_POST['category'] : 'general';
        $subFolder = isset($_POST['subfolder']) ? $_POST['subfolder'] : '';
        $userId = isset($_POST['user_id']) ? $_POST['user_id'] : 0;
        
        $result = $this->processUpload($file, $category, $subFolder, $userId);
        
        if ($result['success']) {
            echo json_encode($result);
        } else {
            http_response_code(400);
            echo json_encode($result);
        }
    }
    
    private function processUpload($file, $category, $subFolder, $userId) {
        $fileName = $file['name'];
        $fileTmpName = $file['tmp_name'];
        $fileType = $file['type'];
        $fileSize = $file['size'];
        
        // Validate file type
        $allAllowedTypes = array_merge($this->allowedImageTypes, $this->allowedVideoTypes, $this->allowedDocTypes);
        if (!in_array($fileType, $allAllowedTypes)) {
            return ["success" => false, "message" => "Tipo de archivo no permitido"];
        }
        
        // Max file size: 50MB
        if ($fileSize > 50 * 1024 * 1024) {
            return ["success" => false, "message" => "El archivo excede el tamaño máximo de 50MB"];
        }
        
        // Build folder path based on category
        $folderPath = $this->buildFolderPath($category, $subFolder, $userId);
        $fullPath = $this->baseUploadPath . $folderPath;
        
        // Create directory if not exists
        if (!file_exists($fullPath)) {
            mkdir($fullPath, 0755, true);
        }
        
        // Generate unique filename
        $extension = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        $newFileName = $this->generateFileName($category) . '.' . $extension;
        $destination = $fullPath . $newFileName;
        
        if (move_uploaded_file($fileTmpName, $destination)) {
            $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http";
            $host = $_SERVER['HTTP_HOST'];
            $url = "$protocol://$host/assets/" . $folderPath . $newFileName;
            
            $mediaType = 'file';
            if (in_array($fileType, $this->allowedImageTypes)) {
                $mediaType = 'image';
            } elseif (in_array($fileType, $this->allowedVideoTypes)) {
                $mediaType = 'video';
            } elseif (in_array($fileType, $this->allowedDocTypes)) {
                $mediaType = 'document';
            }
            
            return [
                "success" => true,
                "message" => "Archivo subido correctamente",
                "url" => $url,
                "filename" => $newFileName,
                "type" => $mediaType,
                "size" => $fileSize,
                "path" => $folderPath . $newFileName
            ];
        } else {
            return ["success" => false, "message" => "Error al guardar el archivo"];
        }
    }
    
    private function buildFolderPath($category, $subFolder, $userId) {
        $path = '';
        
        switch ($category) {
            case 'members':
            case 'miembros':
                // assets/miembros/{user_id}/
                $path = 'miembros/' . ($userId ? $userId . '/' : '');
                break;
                
            case 'posts':
            case 'publicaciones':
                // assets/miembros/{user_id}/publicaciones/{post_id}/
                $path = 'miembros/' . ($userId ? $userId . '/' : '') . 'publicaciones/';
                if ($subFolder) {
                    $path .= $subFolder . '/';
                }
                break;
                
            case 'avatars':
                // assets/miembros/{user_id}/avatar/
                $path = 'miembros/' . ($userId ? $userId . '/' : '') . 'avatar/';
                break;
                
            case 'events':
            case 'eventos':
                // assets/eventos/{event_id}/
                $path = 'eventos/';
                if ($subFolder) {
                    $path .= $subFolder . '/';
                }
                break;
                
            case 'news':
            case 'noticias':
                // assets/noticias/{news_id}/
                $path = 'noticias/';
                if ($subFolder) {
                    $path .= $subFolder . '/';
                }
                break;
                
            case 'announcements':
            case 'anuncios':
                // assets/anuncios/
                $path = 'anuncios/';
                if ($subFolder) {
                    $path .= $subFolder . '/';
                }
                break;
                
            case 'resources':
            case 'recursos':
                // assets/recursos/{category}/
                $path = 'recursos/';
                if ($subFolder) {
                    $path .= $subFolder . '/';
                }
                break;
                
            case 'companies':
            case 'empresas':
                // assets/empresas/{company_id}/
                $path = 'empresas/';
                if ($subFolder) {
                    $path .= $subFolder . '/';
                }
                break;
                
            case 'toolbox':
                // assets/toolbox/servicios/
                $path = 'toolbox/';
                if ($subFolder) {
                    $path .= $subFolder . '/';
                }
                break;
                
            default:
                // assets/general/
                $path = 'general/';
                break;
        }
        
        return $path;
    }
    
    private function generateFileName($category) {
        $prefix = substr($category, 0, 3);
        return $prefix . '_' . time() . '_' . bin2hex(random_bytes(4));
    }
    
    public function uploadMultiple() {
        if (!isset($_FILES['files'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "No files uploaded"]);
            return;
        }
        
        $category = isset($_POST['category']) ? $_POST['category'] : 'general';
        $subFolder = isset($_POST['subfolder']) ? $_POST['subfolder'] : '';
        $userId = isset($_POST['user_id']) ? $_POST['user_id'] : 0;
        
        $results = [];
        $files = $_FILES['files'];
        $fileCount = count($files['name']);
        
        for ($i = 0; $i < $fileCount; $i++) {
            $file = [
                'name' => $files['name'][$i],
                'type' => $files['type'][$i],
                'tmp_name' => $files['tmp_name'][$i],
                'error' => $files['error'][$i],
                'size' => $files['size'][$i]
            ];
            
            if ($file['error'] === UPLOAD_ERR_OK) {
                $results[] = $this->processUpload($file, $category, $subFolder, $userId);
            } else {
                $results[] = ["success" => false, "message" => "Error uploading file: " . $file['name']];
            }
        }
        
        echo json_encode([
            "success" => true,
            "files" => $results,
            "total" => $fileCount,
            "uploaded" => count(array_filter($results, fn($r) => $r['success']))
        ]);
    }
    
    public function deleteFile() {
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!isset($data['path'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Path not provided"]);
            return;
        }
        
        $filePath = $this->baseUploadPath . $data['path'];
        
        // Security: prevent directory traversal
        $realPath = realpath($filePath);
        $basePath = realpath($this->baseUploadPath);
        
        if ($realPath === false || strpos($realPath, $basePath) !== 0) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "Invalid path"]);
            return;
        }
        
        if (file_exists($filePath) && unlink($filePath)) {
            echo json_encode(["success" => true, "message" => "Archivo eliminado"]);
        } else {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al eliminar archivo"]);
        }
    }
}
?>
