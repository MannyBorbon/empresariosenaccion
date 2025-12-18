<?php
/**
 * API de Toolbox para Miembros
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];
$uri = $_SERVER['REQUEST_URI'];

// Parse action
$action = isset($_GET['action']) ? $_GET['action'] : null;
$toolId = isset($_GET['id']) ? $_GET['id'] : null;

if (preg_match('/\/member-toolbox\/categories/', $uri)) {
    $action = 'categories';
} elseif (preg_match('/\/member-toolbox\/my-contacts/', $uri)) {
    $action = 'my-contacts';
} elseif (preg_match('/\/member-toolbox\/(\d+)\/contact/', $uri, $matches)) {
    $action = 'contact';
    $toolId = $matches[1];
} elseif (preg_match('/\/member-toolbox\/(\d+)/', $uri, $matches)) {
    $action = 'detail';
    $toolId = $matches[1];
}

switch($method) {
    case 'GET':
        if ($action === 'categories') {
            getCategories($db);
        } elseif ($action === 'my-contacts') {
            getMyContacts($db);
        } elseif ($action === 'detail') {
            getToolDetail($db, $toolId);
        } else {
            getTools($db);
        }
        break;
    case 'POST':
        if ($action === 'contact') {
            createContact($db, $toolId);
        } else {
            http_response_code(400);
            echo json_encode(["error" => "Acción no válida"]);
        }
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function getTools($db) {
    $category = isset($_GET['category']) ? $_GET['category'] : null;

    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'toolbox_services'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "tools" => []]);
            return;
        }

        $query = "SELECT ts.*, tc.name as category_name, tc.slug as category_slug,
                  u.name as provider_name, u.company as provider_company
                  FROM toolbox_services ts
                  LEFT JOIN toolbox_categories tc ON ts.category_id = tc.id
                  LEFT JOIN users u ON ts.provider_id = u.id
                  WHERE ts.status = 'active'";
        
        if ($category && $category !== 'all') {
            $query .= " AND tc.slug = :category";
        }
        
        $query .= " ORDER BY ts.name ASC";
        
        $stmt = $db->prepare($query);
        if ($category && $category !== 'all') {
            $stmt->bindValue(':category', $category);
        }
        $stmt->execute();
        $tools = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "tools" => $tools]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "tools" => []]);
    }
}

function getCategories($db) {
    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'toolbox_categories'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode([
                "success" => true,
                "categories" => [
                    ["id" => 1, "name" => "Fotografía y Video", "slug" => "fotografia-video"],
                    ["id" => 2, "name" => "Diseño Gráfico", "slug" => "diseno-grafico"],
                    ["id" => 3, "name" => "Marketing Digital", "slug" => "marketing-digital"],
                    ["id" => 4, "name" => "Desarrollo Web", "slug" => "desarrollo-web"],
                    ["id" => 5, "name" => "Consultoría", "slug" => "consultoria"],
                ]
            ]);
            return;
        }

        $query = "SELECT * FROM toolbox_categories ORDER BY name";
        $stmt = $db->query($query);
        $categories = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "categories" => $categories]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "categories" => []]);
    }
}

function getMyContacts($db) {
    $headers = getallheaders();
    $token = isset($headers['Authorization']) ? str_replace('Bearer ', '', $headers['Authorization']) : null;

    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'toolbox_contacts'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "contacts" => []]);
            return;
        }

        $query = "SELECT tc.*, ts.name as service_name
                  FROM toolbox_contacts tc
                  LEFT JOIN toolbox_services ts ON tc.service_id = ts.id
                  ORDER BY tc.created_at DESC LIMIT 20";
        $stmt = $db->query($query);
        $contacts = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "contacts" => $contacts]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "contacts" => []]);
    }
}

function getToolDetail($db, $toolId) {
    try {
        $query = "SELECT ts.*, tc.name as category_name, u.name as provider_name, u.company as provider_company, u.phone as provider_phone, u.email as provider_email
                  FROM toolbox_services ts
                  LEFT JOIN toolbox_categories tc ON ts.category_id = tc.id
                  LEFT JOIN users u ON ts.provider_id = u.id
                  WHERE ts.id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $toolId);
        $stmt->execute();
        $tool = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$tool) {
            http_response_code(404);
            echo json_encode(["success" => false, "error" => "Servicio no encontrado"]);
            return;
        }

        echo json_encode(["success" => true, "tool" => $tool]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}

function createContact($db, $toolId) {
    $data = json_decode(file_get_contents("php://input"));

    try {
        $db->exec("CREATE TABLE IF NOT EXISTS toolbox_contacts (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT,
            service_id INT,
            name VARCHAR(255),
            email VARCHAR(255),
            phone VARCHAR(50),
            message TEXT,
            status ENUM('pending', 'contacted', 'completed') DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");

        $query = "INSERT INTO toolbox_contacts (user_id, service_id, name, email, phone, message) 
                  VALUES (:user_id, :service_id, :name, :email, :phone, :message)";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':user_id', $data->user_id ?? null);
        $stmt->bindValue(':service_id', $toolId);
        $stmt->bindValue(':name', $data->name ?? '');
        $stmt->bindValue(':email', $data->email ?? '');
        $stmt->bindValue(':phone', $data->phone ?? '');
        $stmt->bindValue(':message', $data->message ?? '');
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Contacto enviado", "id" => $db->lastInsertId()]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>
