<?php
/**
 * API de Puntos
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
$action = isset($_GET['action']) ? $_GET['action'] : null;

// Get user from token
$headers = getallheaders();
$token = null;
foreach($headers as $key => $value) {
    if(strtolower($key) === 'authorization') {
        $token = str_replace('Bearer ', '', $value);
        break;
    }
}
$userId = null;

if ($token) {
    try {
        $stmt = $db->prepare("SELECT id FROM users WHERE auth_token = :token LIMIT 1");
        $stmt->bindValue(':token', $token);
        $stmt->execute();
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($user) $userId = $user['id'];
    } catch(PDOException $e) {}
}

switch($method) {
    case 'GET':
        if ($action === 'balance') {
            getBalance($db, $userId);
        } elseif ($action === 'history') {
            getHistory($db, $userId);
        } else {
            getBalance($db, $userId);
        }
        break;
    case 'POST':
        addPoints($db, $userId);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function getBalance($db, $userId) {
    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'user_points'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode([
                "success" => true,
                "balance" => 0,
                "total_earned" => 0,
                "total_spent" => 0
            ]);
            return;
        }

        $query = "SELECT 
                    COALESCE(SUM(CASE WHEN type = 'earned' THEN points ELSE 0 END), 0) as total_earned,
                    COALESCE(SUM(CASE WHEN type = 'spent' THEN points ELSE 0 END), 0) as total_spent
                  FROM user_points WHERE user_id = :user_id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':user_id', $userId);
        $stmt->execute();
        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        $balance = $result['total_earned'] - $result['total_spent'];

        echo json_encode([
            "success" => true,
            "balance" => (int)$balance,
            "total_earned" => (int)$result['total_earned'],
            "total_spent" => (int)$result['total_spent']
        ]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "balance" => 0, "total_earned" => 0, "total_spent" => 0]);
    }
}

function getHistory($db, $userId) {
    try {
        $tableCheck = $db->query("SHOW TABLES LIKE 'user_points'");
        if ($tableCheck->rowCount() === 0) {
            echo json_encode(["success" => true, "history" => []]);
            return;
        }

        $query = "SELECT * FROM user_points WHERE user_id = :user_id ORDER BY created_at DESC LIMIT 50";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':user_id', $userId);
        $stmt->execute();
        $history = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "history" => $history]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "history" => []]);
    }
}

function addPoints($db, $userId) {
    $data = json_decode(file_get_contents("php://input"));

    try {
        $db->exec("CREATE TABLE IF NOT EXISTS user_points (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            points INT NOT NULL,
            type ENUM('earned', 'spent') DEFAULT 'earned',
            reason VARCHAR(255),
            reference_type VARCHAR(50),
            reference_id INT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");

        $query = "INSERT INTO user_points (user_id, points, type, reason, reference_type, reference_id) 
                  VALUES (:user_id, :points, :type, :reason, :reference_type, :reference_id)";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':user_id', $userId);
        $stmt->bindValue(':points', $data->points ?? 0);
        $stmt->bindValue(':type', $data->type ?? 'earned');
        $stmt->bindValue(':reason', $data->reason ?? '');
        $stmt->bindValue(':reference_type', $data->reference_type ?? null);
        $stmt->bindValue(':reference_id', $data->reference_id ?? null);
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Puntos agregados"]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>
