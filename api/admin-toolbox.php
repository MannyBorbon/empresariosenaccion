<?php
/**
 * API de Toolbox Admin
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
$uri = $_SERVER['REQUEST_URI'];

// Parse URI and query params to get action
$action = isset($_GET['action']) ? $_GET['action'] : null;
$toolId = isset($_GET['id']) ? $_GET['id'] : null;

// Also check URI for backwards compatibility
if (!$action) {
    if (preg_match('/\/admin-toolbox\/categories/', $uri)) {
        $action = 'categories';
    } elseif (preg_match('/\/admin-toolbox\/stats/', $uri)) {
        $action = 'stats';
    } elseif (preg_match('/\/admin-toolbox\/contacts/', $uri)) {
        $action = 'contacts';
    } elseif (preg_match('/\/admin-toolbox\/(\d+)/', $uri, $matches)) {
        $action = 'single';
        $toolId = $matches[1];
    }
}

switch($method) {
    case 'GET':
        if ($action === 'categories') {
            handleGetCategories($db);
        } elseif ($action === 'stats') {
            handleGetStats($db);
        } elseif ($action === 'contacts') {
            handleGetContacts($db);
        } else {
            handleGetTools($db);
        }
        break;
    case 'POST':
        handlePost($db);
        break;
    case 'PUT':
        handlePut($db, $toolId ?? null);
        break;
    case 'DELETE':
        handleDelete($db, $toolId ?? null);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function handleGetTools($db) {
    $category = isset($_GET['category']) ? $_GET['category'] : null;
    
    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'toolbox_services'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "tools" => []]);
            return;
        }

        $query = "SELECT ts.*, 
                  tc.name as category_name, tc.slug as category_slug,
                  u.name as provider_name, u.email as provider_email
                  FROM toolbox_services ts
                  LEFT JOIN toolbox_categories tc ON ts.category_id = tc.id
                  LEFT JOIN users u ON ts.provider_id = u.id
                  WHERE 1=1";
        
        if ($category && $category !== 'all') {
            $query .= " AND tc.slug = :category";
        }
        
        $query .= " ORDER BY ts.created_at DESC";
        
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

function handleGetCategories($db) {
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
                    ["id" => 6, "name" => "Contabilidad", "slug" => "contabilidad"],
                    ["id" => 7, "name" => "Legal", "slug" => "legal"],
                    ["id" => 8, "name" => "Capacitación", "slug" => "capacitacion"],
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

function handleGetStats($db) {
    try {
        $stats = [
            "totalTools" => 0,
            "activeTools" => 0,
            "totalProviders" => 0,
            "pendingContacts" => 0
        ];

        $tableCheck = $db->query("SHOW TABLES LIKE 'toolbox_services'");
        if ($tableCheck->rowCount() > 0) {
            $stats["totalTools"] = $db->query("SELECT COUNT(*) FROM toolbox_services")->fetchColumn();
            $stats["activeTools"] = $db->query("SELECT COUNT(*) FROM toolbox_services WHERE status = 'active'")->fetchColumn();
        }

        $providerCheck = $db->query("SHOW TABLES LIKE 'toolbox_providers'");
        if ($providerCheck->rowCount() > 0) {
            $stats["totalProviders"] = $db->query("SELECT COUNT(*) FROM toolbox_providers WHERE status = 'active'")->fetchColumn();
        }

        $contactCheck = $db->query("SHOW TABLES LIKE 'toolbox_contacts'");
        if ($contactCheck->rowCount() > 0) {
            $stats["pendingContacts"] = $db->query("SELECT COUNT(*) FROM toolbox_contacts WHERE status = 'pending'")->fetchColumn();
        }

        echo json_encode(["success" => true, "stats" => $stats]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "stats" => ["totalTools" => 0, "activeTools" => 0, "totalProviders" => 0, "pendingContacts" => 0]]);
    }
}

function handleGetContacts($db) {
    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'toolbox_contacts'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "contacts" => []]);
            return;
        }

        $query = "SELECT tc.*, u.name as user_name, u.email as user_email, ts.name as service_name
                  FROM toolbox_contacts tc
                  LEFT JOIN users u ON tc.user_id = u.id
                  LEFT JOIN toolbox_services ts ON tc.service_id = ts.id
                  ORDER BY tc.created_at DESC";
        $stmt = $db->query($query);
        $contacts = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "contacts" => $contacts]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "contacts" => []]);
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
        $query = "INSERT INTO toolbox_services (name, description, category_id, price, status, image, provider_id) 
                  VALUES (:name, :description, :category_id, :price, :status, :image, :provider_id)";

        $stmt = $db->prepare($query);
        $stmt->bindValue(':name', $data->name);
        $stmt->bindValue(':description', $data->description ?? '');
        $stmt->bindValue(':category_id', $data->category_id ?? 1);
        $stmt->bindValue(':price', $data->price ?? 0);
        $stmt->bindValue(':status', $data->status ?? 'active');
        $stmt->bindValue(':image', $data->image ?? null);
        $stmt->bindValue(':provider_id', $data->provider_id ?? null);

        $stmt->execute();

        echo json_encode([
            "success" => true,
            "message" => "Servicio creado exitosamente",
            "id" => $db->lastInsertId()
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "error" => "Error al crear servicio: " . $e->getMessage()]);
    }
}

function handlePut($db, $toolId) {
    $data = json_decode(file_get_contents("php://input"));
    $id = $toolId ?? $data->id ?? null;

    if (!$id) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID es requerido"]);
        return;
    }

    try {
        $query = "UPDATE toolbox_services SET 
                  name = :name,
                  description = :description,
                  category_id = :category_id,
                  price = :price,
                  status = :status,
                  image = :image
                  WHERE id = :id";

        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->bindValue(':name', $data->name);
        $stmt->bindValue(':description', $data->description ?? '');
        $stmt->bindValue(':category_id', $data->category_id ?? 1);
        $stmt->bindValue(':price', $data->price ?? 0);
        $stmt->bindValue(':status', $data->status ?? 'active');
        $stmt->bindValue(':image', $data->image ?? null);

        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Servicio actualizado exitosamente"]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "error" => "Error al actualizar servicio: " . $e->getMessage()]);
    }
}

function handleDelete($db, $toolId) {
    $id = $toolId ?? (isset($_GET['id']) ? $_GET['id'] : null);

    if (!$id) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID es requerido"]);
        return;
    }

    try {
        $query = "DELETE FROM toolbox_services WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Servicio eliminado exitosamente"]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "error" => "Error al eliminar servicio: " . $e->getMessage()]);
    }
}
?>
