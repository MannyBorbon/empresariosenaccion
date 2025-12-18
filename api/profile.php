<?php
/**
 * API de Perfil de Usuario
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

// Parse action from URI or query params
$action = isset($_GET['action']) ? $_GET['action'] : null;
$userId = isset($_GET['id']) ? $_GET['id'] : null;

// Check URI patterns
if (preg_match('/\/profile\/me/', $uri)) {
    $action = 'me';
} elseif (preg_match('/\/profile\/avatar/', $uri)) {
    $action = 'avatar';
} elseif (preg_match('/\/profile\/cover/', $uri)) {
    $action = 'cover';
} elseif (preg_match('/\/profile\/skills/', $uri)) {
    $action = 'skills';
} elseif (preg_match('/\/profile\/(\d+)\/posts/', $uri, $matches)) {
    $action = 'user_posts';
    $userId = $matches[1];
} elseif (preg_match('/\/profile\/(\d+)/', $uri, $matches)) {
    $action = 'user';
    $userId = $matches[1];
}

// Get token and user
$headers = getallheaders();
$token = null;
foreach($headers as $key => $value) {
    if(strtolower($key) === 'authorization') {
        $token = str_replace('Bearer ', '', $value);
        break;
    }
}
$currentUserId = null;

if ($token) {
    try {
        // Get user from auth_token in users table
        $stmt = $db->prepare("SELECT id FROM users WHERE auth_token = :token LIMIT 1");
        $stmt->bindValue(':token', $token);
        $stmt->execute();
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($user) {
            $currentUserId = $user['id'];
        }
    } catch(PDOException $e) {
        // Error getting user
    }
}

switch($method) {
    case 'GET':
        if ($action === 'me') {
            getMyProfile($db, $currentUserId);
        } elseif ($action === 'user') {
            getUserProfile($db, $userId);
        } elseif ($action === 'user_posts') {
            getUserPosts($db, $userId);
        } else {
            getMyProfile($db, $currentUserId);
        }
        break;
    case 'POST':
        if ($action === 'avatar') {
            updateAvatar($db, $currentUserId);
        } elseif ($action === 'cover') {
            updateCover($db, $currentUserId);
        } elseif ($action === 'skills') {
            updateSkills($db, $currentUserId);
        } else {
            http_response_code(400);
            echo json_encode(["error" => "Acción no válida"]);
        }
        break;
    case 'PUT':
        updateProfile($db, $currentUserId);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function getMyProfile($db, $userId) {
    if (!$userId) {
        http_response_code(401);
        echo json_encode(["success" => false, "error" => "No autorizado"]);
        return;
    }
    getUserProfile($db, $userId);
}

function getUserProfile($db, $userId) {
    try {
        $query = "SELECT id, name, email, company, avatar, initials, title, bio, 
                  location, phone, website, linkedin, industry, member_since, 
                  connections, plan, status, referral_code, created_at,
                  COALESCE(is_toolbox_provider, 0) as is_toolbox_provider
                  FROM users WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $userId);
        $stmt->execute();
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user) {
            http_response_code(404);
            echo json_encode(["success" => false, "error" => "Usuario no encontrado"]);
            return;
        }

        // Get skills
        $skillsQuery = "SELECT skill FROM user_skills WHERE user_id = :user_id";
        $skillsStmt = $db->prepare($skillsQuery);
        $skillsStmt->bindValue(':user_id', $userId);
        $skillsStmt->execute();
        $skills = $skillsStmt->fetchAll(PDO::FETCH_COLUMN);
        $user['skills'] = $skills;

        // Get connection count
        $connQuery = "SELECT COUNT(*) FROM connections WHERE (user_id = :id1 OR connected_user_id = :id2) AND status = 'accepted'";
        $connStmt = $db->prepare($connQuery);
        $connStmt->bindValue(':id1', $userId);
        $connStmt->bindValue(':id2', $userId);
        $connStmt->execute();
        $user['connections_count'] = $connStmt->fetchColumn();

        echo json_encode([
            "success" => true,
            "profile" => $user
        ]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}

function getUserPosts($db, $userId) {
    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'posts'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "posts" => []]);
            return;
        }

        $query = "SELECT p.*, u.name as author_name, u.initials as author_initials, u.avatar as author_avatar
                  FROM posts p
                  JOIN users u ON p.user_id = u.id
                  WHERE p.user_id = :user_id AND p.status = 'active'
                  ORDER BY p.created_at DESC LIMIT 20";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':user_id', $userId);
        $stmt->execute();
        $posts = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "posts" => $posts]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "posts" => []]);
    }
}

function updateProfile($db, $userId) {
    if (!$userId) {
        http_response_code(401);
        echo json_encode(["success" => false, "error" => "No autorizado"]);
        return;
    }

    $data = json_decode(file_get_contents("php://input"));

    try {
        $query = "UPDATE users SET 
                  name = COALESCE(:name, name),
                  company = COALESCE(:company, company),
                  title = COALESCE(:title, title),
                  bio = COALESCE(:bio, bio),
                  location = COALESCE(:location, location),
                  phone = COALESCE(:phone, phone),
                  website = COALESCE(:website, website),
                  linkedin = COALESCE(:linkedin, linkedin),
                  industry = COALESCE(:industry, industry)
                  WHERE id = :id";

        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $userId);
        $stmt->bindValue(':name', $data->name ?? null);
        $stmt->bindValue(':company', $data->company ?? null);
        $stmt->bindValue(':title', $data->title ?? null);
        $stmt->bindValue(':bio', $data->bio ?? null);
        $stmt->bindValue(':location', $data->location ?? null);
        $stmt->bindValue(':phone', $data->phone ?? null);
        $stmt->bindValue(':website', $data->website ?? null);
        $stmt->bindValue(':linkedin', $data->linkedin ?? null);
        $stmt->bindValue(':industry', $data->industry ?? null);
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Perfil actualizado"]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}

function updateAvatar($db, $userId) {
    if (!$userId) {
        http_response_code(401);
        echo json_encode(["success" => false, "error" => "No autorizado"]);
        return;
    }

    $data = json_decode(file_get_contents("php://input"));

    try {
        $query = "UPDATE users SET avatar = :url WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $userId);
        $stmt->bindValue(':url', $data->url);
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Avatar actualizado"]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}

function updateCover($db, $userId) {
    if (!$userId) {
        http_response_code(401);
        echo json_encode(["success" => false, "error" => "No autorizado"]);
        return;
    }

    $data = json_decode(file_get_contents("php://input"));

    try {
        $query = "UPDATE users SET cover_image = :url WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $userId);
        $stmt->bindValue(':url', $data->url);
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Cover actualizado"]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}

function updateSkills($db, $userId) {
    if (!$userId) {
        http_response_code(401);
        echo json_encode(["success" => false, "error" => "No autorizado"]);
        return;
    }

    $data = json_decode(file_get_contents("php://input"));

    try {
        // Create table if not exists
        $db->exec("CREATE TABLE IF NOT EXISTS user_skills (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            skill VARCHAR(100) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");

        // Delete existing skills
        $deleteQuery = "DELETE FROM user_skills WHERE user_id = :user_id";
        $deleteStmt = $db->prepare($deleteQuery);
        $deleteStmt->bindValue(':user_id', $userId);
        $deleteStmt->execute();

        // Insert new skills
        if (!empty($data->skills) && is_array($data->skills)) {
            $insertQuery = "INSERT INTO user_skills (user_id, skill) VALUES (:user_id, :skill)";
            $insertStmt = $db->prepare($insertQuery);
            
            foreach ($data->skills as $skill) {
                $insertStmt->bindValue(':user_id', $userId);
                $insertStmt->bindValue(':skill', $skill);
                $insertStmt->execute();
            }
        }

        echo json_encode(["success" => true, "message" => "Skills actualizados"]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>
