<?php
/**
 * API de Roles y Permisos - Admin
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
        // Get roles with user counts
        $rolesQuery = "SELECT 
            r.id, r.name, r.slug, r.description, r.color, r.permissions, r.created_at,
            (SELECT COUNT(*) FROM users WHERE role = r.slug OR plan = r.slug) as user_count
            FROM roles r
            ORDER BY r.id ASC";
        
        $stmt = $db->query($rolesQuery);
        $roles = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // If no roles table exists, return default roles based on users table
        if (empty($roles)) {
            // Get counts from users table
            $adminCount = $db->query("SELECT COUNT(*) FROM users WHERE role = 'admin'")->fetchColumn();
            $moderatorCount = $db->query("SELECT COUNT(*) FROM users WHERE role = 'moderator'")->fetchColumn();
            $premiumCount = $db->query("SELECT COUNT(*) FROM users WHERE plan = 'premium'")->fetchColumn();
            $memberCount = $db->query("SELECT COUNT(*) FROM users WHERE role = 'member' OR role IS NULL")->fetchColumn();
            $totalUsers = $db->query("SELECT COUNT(*) FROM users")->fetchColumn();
            
            $roles = [
                [
                    'id' => 'admin',
                    'name' => 'Administrador',
                    'slug' => 'admin',
                    'description' => 'Acceso completo a todas las funciones del sistema',
                    'color' => 'bg-red-500',
                    'user_count' => (int)$adminCount,
                    'permissions' => json_encode([
                        'dashboard' => ['view' => true, 'edit' => true, 'delete' => true],
                        'members' => ['view' => true, 'edit' => true, 'delete' => true],
                        'events' => ['view' => true, 'edit' => true, 'delete' => true],
                        'toolbox' => ['view' => true, 'edit' => true, 'delete' => true],
                        'payments' => ['view' => true, 'edit' => true, 'delete' => true],
                        'settings' => ['view' => true, 'edit' => true, 'delete' => true],
                    ])
                ],
                [
                    'id' => 'moderator',
                    'name' => 'Moderador',
                    'slug' => 'moderator',
                    'description' => 'Puede gestionar contenido y miembros',
                    'color' => 'bg-blue-500',
                    'user_count' => (int)$moderatorCount,
                    'permissions' => json_encode([
                        'dashboard' => ['view' => true, 'edit' => false, 'delete' => false],
                        'members' => ['view' => true, 'edit' => true, 'delete' => false],
                        'events' => ['view' => true, 'edit' => true, 'delete' => false],
                        'toolbox' => ['view' => true, 'edit' => false, 'delete' => false],
                        'payments' => ['view' => true, 'edit' => false, 'delete' => false],
                        'settings' => ['view' => false, 'edit' => false, 'delete' => false],
                    ])
                ],
                [
                    'id' => 'premium',
                    'name' => 'Miembro Premium',
                    'slug' => 'premium',
                    'description' => 'Acceso a funciones premium y beneficios exclusivos',
                    'color' => 'bg-yellow-500',
                    'user_count' => (int)$premiumCount,
                    'permissions' => json_encode([
                        'dashboard' => ['view' => true, 'edit' => false, 'delete' => false],
                        'members' => ['view' => true, 'edit' => false, 'delete' => false],
                        'events' => ['view' => true, 'edit' => false, 'delete' => false],
                        'toolbox' => ['view' => true, 'edit' => true, 'delete' => false],
                        'payments' => ['view' => true, 'edit' => false, 'delete' => false],
                        'settings' => ['view' => false, 'edit' => false, 'delete' => false],
                    ])
                ],
                [
                    'id' => 'member',
                    'name' => 'Miembro Básico',
                    'slug' => 'member',
                    'description' => 'Acceso básico a la plataforma',
                    'color' => 'bg-gray-500',
                    'user_count' => (int)$memberCount,
                    'permissions' => json_encode([
                        'dashboard' => ['view' => true, 'edit' => false, 'delete' => false],
                        'members' => ['view' => true, 'edit' => false, 'delete' => false],
                        'events' => ['view' => true, 'edit' => false, 'delete' => false],
                        'toolbox' => ['view' => true, 'edit' => false, 'delete' => false],
                        'payments' => ['view' => false, 'edit' => false, 'delete' => false],
                        'settings' => ['view' => false, 'edit' => false, 'delete' => false],
                    ])
                ],
            ];
            
            // Parse permissions for each role
            foreach ($roles as &$role) {
                $role['permissions'] = json_decode($role['permissions'], true);
            }
            
            echo json_encode([
                "success" => true,
                "roles" => $roles,
                "stats" => [
                    "totalRoles" => count($roles),
                    "admins" => (int)$adminCount,
                    "moderators" => (int)$moderatorCount,
                    "totalMembers" => (int)$totalUsers
                ]
            ]);
            return;
        }
        
        // Parse permissions JSON for each role
        foreach ($roles as &$role) {
            $role['permissions'] = json_decode($role['permissions'], true);
            $role['user_count'] = (int)$role['user_count'];
        }
        
        // Get stats
        $adminCount = 0;
        $moderatorCount = 0;
        $totalMembers = 0;
        
        foreach ($roles as $role) {
            if ($role['slug'] === 'admin') $adminCount = $role['user_count'];
            if ($role['slug'] === 'moderator') $moderatorCount = $role['user_count'];
            $totalMembers += $role['user_count'];
        }
        
        echo json_encode([
            "success" => true,
            "roles" => $roles,
            "stats" => [
                "totalRoles" => count($roles),
                "admins" => $adminCount,
                "moderators" => $moderatorCount,
                "totalMembers" => $totalMembers
            ]
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al obtener roles: " . $e->getMessage()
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
        $slug = strtolower(preg_replace('/[^a-zA-Z0-9]/', '_', $data->name));
        
        $query = "INSERT INTO roles (name, slug, description, color, permissions) 
                  VALUES (:name, :slug, :description, :color, :permissions)";
        
        $stmt = $db->prepare($query);
        $stmt->bindValue(':name', $data->name);
        $stmt->bindValue(':slug', $slug);
        $stmt->bindValue(':description', $data->description ?? '');
        $stmt->bindValue(':color', $data->color ?? 'bg-gray-500');
        $stmt->bindValue(':permissions', json_encode($data->permissions ?? []));
        
        $stmt->execute();
        
        echo json_encode([
            "success" => true,
            "message" => "Rol creado exitosamente",
            "id" => $db->lastInsertId()
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al crear rol: " . $e->getMessage()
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
        $query = "UPDATE roles SET 
                  name = :name,
                  description = :description,
                  color = :color,
                  permissions = :permissions
                  WHERE id = :id OR slug = :slug";
        
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $data->id);
        $stmt->bindValue(':slug', $data->id);
        $stmt->bindValue(':name', $data->name);
        $stmt->bindValue(':description', $data->description ?? '');
        $stmt->bindValue(':color', $data->color ?? 'bg-gray-500');
        $stmt->bindValue(':permissions', json_encode($data->permissions ?? []));
        
        $stmt->execute();
        
        echo json_encode([
            "success" => true,
            "message" => "Rol actualizado exitosamente"
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al actualizar rol: " . $e->getMessage()
        ]);
    }
}

function handleDelete($db) {
    $id = isset($_GET['id']) ? $_GET['id'] : null;
    
    if (!$id) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID es requerido"]);
        return;
    }
    
    // Prevent deleting admin role
    if ($id === 'admin') {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "No se puede eliminar el rol de administrador"]);
        return;
    }
    
    try {
        $query = "DELETE FROM roles WHERE id = :id OR slug = :slug";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->bindValue(':slug', $id);
        $stmt->execute();
        
        echo json_encode([
            "success" => true,
            "message" => "Rol eliminado exitosamente"
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al eliminar rol: " . $e->getMessage()
        ]);
    }
}
?>
