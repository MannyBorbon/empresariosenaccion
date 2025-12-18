<?php
/**
 * API de Empresas - Admin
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
    try {
        // Check if companies table exists
        $tableCheck = $db->query("SHOW TABLES LIKE 'companies'");
        if ($tableCheck->rowCount() === 0) {
            // Try to get companies from users table
            $query = "SELECT DISTINCT company as name, industry, location, 
                      COUNT(*) as members
                      FROM users 
                      WHERE company IS NOT NULL AND company != ''
                      GROUP BY company, industry, location";
            $stmt = $db->query($query);
            $companies = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            // Add IDs and default values
            foreach ($companies as $i => &$company) {
                $company['id'] = $i + 1;
                $company['website'] = '';
                $company['employees'] = 0;
                $company['status'] = 'active';
                $company['logo'] = null;
            }
            
            echo json_encode([
                "success" => true,
                "companies" => $companies,
                "total" => count($companies)
            ]);
            return;
        }

        $industry = isset($_GET['industry']) ? $_GET['industry'] : null;
        $search = isset($_GET['search']) ? $_GET['search'] : null;

        $query = "SELECT c.*, 
                  (SELECT COUNT(*) FROM users WHERE company = c.name) as members
                  FROM companies c WHERE 1=1";
        $params = [];

        if ($industry && $industry !== 'Todas') {
            $query .= " AND c.industry = :industry";
            $params[':industry'] = $industry;
        }

        if ($search) {
            $query .= " AND (c.name LIKE :search OR c.location LIKE :search)";
            $params[':search'] = "%$search%";
        }

        $query .= " ORDER BY c.name ASC";

        $stmt = $db->prepare($query);
        foreach ($params as $key => $value) {
            $stmt->bindValue($key, $value);
        }
        $stmt->execute();
        $companies = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            "success" => true,
            "companies" => $companies,
            "total" => count($companies)
        ]);

    } catch(PDOException $e) {
        echo json_encode([
            "success" => true,
            "companies" => [],
            "total" => 0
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
        // Create table if not exists
        $db->exec("CREATE TABLE IF NOT EXISTS companies (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            industry VARCHAR(100),
            location VARCHAR(255),
            website VARCHAR(255),
            employees INT DEFAULT 0,
            status ENUM('active', 'pending', 'inactive') DEFAULT 'active',
            logo VARCHAR(500),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");

        $query = "INSERT INTO companies (name, industry, location, website, employees, status, logo) 
                  VALUES (:name, :industry, :location, :website, :employees, :status, :logo)";

        $stmt = $db->prepare($query);
        $stmt->bindValue(':name', $data->name);
        $stmt->bindValue(':industry', $data->industry ?? 'Tecnología');
        $stmt->bindValue(':location', $data->location ?? '');
        $stmt->bindValue(':website', $data->website ?? '');
        $stmt->bindValue(':employees', $data->employees ?? 0);
        $stmt->bindValue(':status', $data->status ?? 'active');
        $stmt->bindValue(':logo', $data->logo ?? null);

        $stmt->execute();

        echo json_encode([
            "success" => true,
            "message" => "Empresa creada exitosamente",
            "id" => $db->lastInsertId()
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al crear empresa: " . $e->getMessage()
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
        $query = "UPDATE companies SET 
                  name = :name,
                  industry = :industry,
                  location = :location,
                  website = :website,
                  employees = :employees,
                  status = :status
                  WHERE id = :id";

        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $data->id);
        $stmt->bindValue(':name', $data->name);
        $stmt->bindValue(':industry', $data->industry ?? 'Tecnología');
        $stmt->bindValue(':location', $data->location ?? '');
        $stmt->bindValue(':website', $data->website ?? '');
        $stmt->bindValue(':employees', $data->employees ?? 0);
        $stmt->bindValue(':status', $data->status ?? 'active');

        $stmt->execute();

        echo json_encode([
            "success" => true,
            "message" => "Empresa actualizada exitosamente"
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al actualizar empresa: " . $e->getMessage()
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
        $query = "DELETE FROM companies WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->execute();

        echo json_encode([
            "success" => true,
            "message" => "Empresa eliminada exitosamente"
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al eliminar empresa: " . $e->getMessage()
        ]);
    }
}
?>
