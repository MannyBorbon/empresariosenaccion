<?php
/**
 * API de Gestión de Miembros - Admin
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
    $status = isset($_GET['status']) ? $_GET['status'] : null;
    $search = isset($_GET['search']) ? $_GET['search'] : null;
    $recent = isset($_GET['recent']) ? $_GET['recent'] : null;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : ($recent ? 5 : 50);
    $offset = isset($_GET['offset']) ? (int)$_GET['offset'] : 0;

    // Si es recent, devolver solo los últimos miembros
    if ($recent) {
        try {
            $query = "SELECT id, name, email, company, avatar, initials, plan, status, created_at 
                      FROM users WHERE role = 'member' ORDER BY created_at DESC LIMIT 5";
            $stmt = $db->query($query);
            $members = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($members);
            return;
        } catch(PDOException $e) {
            echo json_encode([]);
            return;
        }
    }

    $query = "SELECT id, email, name, company, avatar, initials, title, bio, 
              location, phone, website, linkedin, industry, member_since, 
              connections, plan, status, referred_by, created_at,
              COALESCE(is_toolbox_provider, 0) as is_toolbox_provider,
              (SELECT COUNT(*) FROM users u2 WHERE u2.referred_by = users.id) as referrals,
              (SELECT COUNT(*) FROM event_attendees ea WHERE ea.user_id = users.id AND ea.status = 'attended') as events_attended
              FROM users WHERE role = 'member'";
    
    $params = [];
    
    if ($status) {
        $query .= " AND status = :status";
        $params[':status'] = $status;
    }
    
    if ($search) {
        $query .= " AND (name LIKE :search OR email LIKE :search OR company LIKE :search)";
        $params[':search'] = "%$search%";
    }
    
    $query .= " ORDER BY created_at DESC LIMIT :limit OFFSET :offset";
    
    try {
        $stmt = $db->prepare($query);
        foreach ($params as $key => $value) {
            $stmt->bindValue($key, $value);
        }
        $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
        $stmt->execute();
        
        $members = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Obtener referidor para cada miembro
        foreach ($members as &$member) {
            if ($member['referred_by']) {
                $refQuery = "SELECT name FROM users WHERE id = :id";
                $refStmt = $db->prepare($refQuery);
                $refStmt->bindValue(':id', $member['referred_by']);
                $refStmt->execute();
                $referrer = $refStmt->fetch(PDO::FETCH_ASSOC);
                $member['referred_by_name'] = $referrer ? $referrer['name'] : null;
            } else {
                $member['referred_by_name'] = null;
            }
        }
        
        // Contar total
        $countQuery = "SELECT COUNT(*) as total FROM users WHERE role = 'member'";
        if ($status) {
            $countQuery .= " AND status = '$status'";
        }
        $countStmt = $db->prepare($countQuery);
        $countStmt->execute();
        $total = $countStmt->fetch(PDO::FETCH_ASSOC)['total'];
        
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "members" => $members,
            "total" => (int)$total
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al obtener miembros: " . $e->getMessage()
        ]);
    }
}

function handlePost($db) {
    $data = json_decode(file_get_contents("php://input"));
    
    if (empty($data->email) || empty($data->name)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Email y nombre son requeridos"]);
        return;
    }
    
    try {
        // Generar código de referido único
        $referralCode = strtoupper(substr(str_replace(' ', '', $data->name), 0, 4) . rand(1000, 9999));
        
        // Generar iniciales
        $nameParts = explode(' ', $data->name);
        $initials = '';
        foreach ($nameParts as $part) {
            $initials .= strtoupper(substr($part, 0, 1));
        }
        $initials = substr($initials, 0, 2);
        
        $query = "INSERT INTO users (email, password, name, company, initials, title, bio, 
                  location, phone, website, linkedin, industry, plan, status, referral_code, referred_by)
                  VALUES (:email, :password, :name, :company, :initials, :title, :bio,
                  :location, :phone, :website, :linkedin, :industry, :plan, :status, :referral_code, :referred_by)";
        
        $stmt = $db->prepare($query);
        $stmt->bindValue(':email', $data->email);
        $stmt->bindValue(':password', password_hash($data->password ?? 'temp123', PASSWORD_DEFAULT));
        $stmt->bindValue(':name', $data->name);
        $stmt->bindValue(':company', $data->company ?? null);
        $stmt->bindValue(':initials', $initials);
        $stmt->bindValue(':title', $data->title ?? null);
        $stmt->bindValue(':bio', $data->bio ?? null);
        $stmt->bindValue(':location', $data->location ?? null);
        $stmt->bindValue(':phone', $data->phone ?? null);
        $stmt->bindValue(':website', $data->website ?? null);
        $stmt->bindValue(':linkedin', $data->linkedin ?? null);
        $stmt->bindValue(':industry', $data->industry ?? null);
        $stmt->bindValue(':plan', $data->plan ?? 'basico');
        $stmt->bindValue(':status', $data->status ?? 'pending');
        $stmt->bindValue(':referral_code', $referralCode);
        $stmt->bindValue(':referred_by', $data->referred_by ?? null);
        
        $stmt->execute();
        $newId = $db->lastInsertId();
        
        http_response_code(201);
        echo json_encode([
            "success" => true,
            "message" => "Miembro creado exitosamente",
            "id" => $newId
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al crear miembro: " . $e->getMessage()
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
        // Si solo es cambio de status (aprobar/rechazar)
        if (isset($data->action)) {
            if ($data->action === 'approve') {
                $query = "UPDATE users SET status = 'active', member_since = YEAR(CURRENT_DATE()) WHERE id = :id";
            } elseif ($data->action === 'reject') {
                $query = "UPDATE users SET status = 'inactive' WHERE id = :id";
            } elseif ($data->action === 'suspend') {
                $query = "UPDATE users SET status = 'suspended' WHERE id = :id";
            } elseif ($data->action === 'toggle_toolbox_provider') {
                // Toggle el badge de proveedor de Caja de Herramientas
                $query = "UPDATE users SET is_toolbox_provider = NOT COALESCE(is_toolbox_provider, 0) WHERE id = :id";
            } elseif ($data->action === 'set_toolbox_provider') {
                // Establecer como proveedor de Caja de Herramientas
                $query = "UPDATE users SET is_toolbox_provider = 1 WHERE id = :id";
            } elseif ($data->action === 'remove_toolbox_provider') {
                // Quitar badge de proveedor de Caja de Herramientas
                $query = "UPDATE users SET is_toolbox_provider = 0 WHERE id = :id";
            }
            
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
        
        // Actualización completa
        $query = "UPDATE users SET 
                  name = :name,
                  email = :email,
                  company = :company,
                  title = :title,
                  bio = :bio,
                  location = :location,
                  phone = :phone,
                  website = :website,
                  linkedin = :linkedin,
                  industry = :industry,
                  plan = :plan,
                  status = :status
                  WHERE id = :id";
        
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $data->id);
        $stmt->bindValue(':name', $data->name);
        $stmt->bindValue(':email', $data->email);
        $stmt->bindValue(':company', $data->company ?? null);
        $stmt->bindValue(':title', $data->title ?? null);
        $stmt->bindValue(':bio', $data->bio ?? null);
        $stmt->bindValue(':location', $data->location ?? null);
        $stmt->bindValue(':phone', $data->phone ?? null);
        $stmt->bindValue(':website', $data->website ?? null);
        $stmt->bindValue(':linkedin', $data->linkedin ?? null);
        $stmt->bindValue(':industry', $data->industry ?? null);
        $stmt->bindValue(':plan', $data->plan ?? 'basico');
        $stmt->bindValue(':status', $data->status ?? 'active');
        
        $stmt->execute();
        
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "message" => "Miembro actualizado exitosamente"
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al actualizar miembro: " . $e->getMessage()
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
        $query = "DELETE FROM users WHERE id = :id AND role = 'member'";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Miembro eliminado exitosamente"
            ]);
        } else {
            http_response_code(404);
            echo json_encode([
                "success" => false,
                "error" => "Miembro no encontrado"
            ]);
        }
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al eliminar miembro: " . $e->getMessage()
        ]);
    }
}
?>
