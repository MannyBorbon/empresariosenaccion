<?php
/**
 * API de Referidos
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
if (preg_match('/\/referrals\/network/', $uri)) {
    $action = 'network';
}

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
        if ($action === 'network') {
            getNetwork($db, $userId);
        } else {
            getReferrals($db, $userId);
        }
        break;
    case 'POST':
        createReferral($db, $userId);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function getReferrals($db, $userId) {
    try {
        // Get user's referral code
        $userQuery = "SELECT referral_code FROM users WHERE id = :id";
        $userStmt = $db->prepare($userQuery);
        $userStmt->bindValue(':id', $userId);
        $userStmt->execute();
        $userData = $userStmt->fetch(PDO::FETCH_ASSOC);

        // Get direct referrals (level 1)
        $query = "SELECT id, name, email, company, initials, avatar, status, created_at
                  FROM users WHERE referred_by = :user_id ORDER BY created_at DESC";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':user_id', $userId);
        $stmt->execute();
        $referrals = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get stats
        $totalReferrals = count($referrals);
        $activeReferrals = count(array_filter($referrals, fn($r) => $r['status'] === 'active'));

        echo json_encode([
            "success" => true,
            "referral_code" => $userData['referral_code'] ?? '',
            "referrals" => $referrals,
            "stats" => [
                "total" => $totalReferrals,
                "active" => $activeReferrals,
                "pending" => $totalReferrals - $activeReferrals
            ]
        ]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "referrals" => [], "stats" => ["total" => 0, "active" => 0, "pending" => 0]]);
    }
}

function getNetwork($db, $userId) {
    try {
        // Get direct referrals only (no multi-level)
        $query = "SELECT id, name, company, initials, avatar, status, created_at 
                  FROM users WHERE referred_by = :user_id ORDER BY created_at DESC";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':user_id', $userId);
        $stmt->execute();
        $referrals = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $totalReferrals = count($referrals);
        $activeReferrals = count(array_filter($referrals, fn($r) => $r['status'] === 'active'));

        // Calculate achievements (logros simples)
        $achievements = [];
        
        if ($totalReferrals >= 1) {
            $achievements[] = [
                "id" => "first_referral",
                "title" => "¡Primer Referido!",
                "description" => "Invitaste a tu primer miembro",
                "icon" => "star",
                "unlocked" => true
            ];
        }
        
        if ($totalReferrals >= 5) {
            $achievements[] = [
                "id" => "five_referrals",
                "title" => "Embajador",
                "description" => "Has referido a 5 personas",
                "icon" => "users",
                "unlocked" => true
            ];
        }
        
        if ($totalReferrals >= 10) {
            $achievements[] = [
                "id" => "ten_referrals",
                "title" => "¡Llevas 10!",
                "description" => "Excelente trabajo, 10 referidos",
                "icon" => "trophy",
                "unlocked" => true
            ];
        }
        
        if ($totalReferrals >= 25) {
            $achievements[] = [
                "id" => "twentyfive_referrals",
                "title" => "Influencer",
                "description" => "25 personas confían en ti",
                "icon" => "award",
                "unlocked" => true
            ];
        }
        
        if ($totalReferrals >= 50) {
            $achievements[] = [
                "id" => "fifty_referrals",
                "title" => "Leyenda",
                "description" => "50 referidos, eres increíble",
                "icon" => "crown",
                "unlocked" => true
            ];
        }

        // Add locked achievements for motivation
        if ($totalReferrals < 1) {
            $achievements[] = ["id" => "first_referral", "title" => "¡Primer Referido!", "description" => "Invita a tu primer miembro", "icon" => "star", "unlocked" => false, "progress" => $totalReferrals, "target" => 1];
        }
        if ($totalReferrals < 5 && $totalReferrals >= 1) {
            $achievements[] = ["id" => "five_referrals", "title" => "Embajador", "description" => "Refiere a 5 personas", "icon" => "users", "unlocked" => false, "progress" => $totalReferrals, "target" => 5];
        }
        if ($totalReferrals < 10 && $totalReferrals >= 5) {
            $achievements[] = ["id" => "ten_referrals", "title" => "¡Llevas 10!", "description" => "Llega a 10 referidos", "icon" => "trophy", "unlocked" => false, "progress" => $totalReferrals, "target" => 10];
        }
        if ($totalReferrals < 25 && $totalReferrals >= 10) {
            $achievements[] = ["id" => "twentyfive_referrals", "title" => "Influencer", "description" => "Alcanza 25 referidos", "icon" => "award", "unlocked" => false, "progress" => $totalReferrals, "target" => 25];
        }
        if ($totalReferrals < 50 && $totalReferrals >= 25) {
            $achievements[] = ["id" => "fifty_referrals", "title" => "Leyenda", "description" => "Llega a 50 referidos", "icon" => "crown", "unlocked" => false, "progress" => $totalReferrals, "target" => 50];
        }

        echo json_encode([
            "success" => true,
            "referrals" => $referrals,
            "total" => $totalReferrals,
            "active" => $activeReferrals,
            "achievements" => $achievements
        ]);

    } catch(PDOException $e) {
        echo json_encode(["success" => true, "referrals" => [], "total" => 0, "active" => 0, "achievements" => []]);
    }
}

function createReferral($db, $userId) {
    $data = json_decode(file_get_contents("php://input"));

    if (empty($data->email) || empty($data->name)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Email y nombre requeridos"]);
        return;
    }

    try {
        // Check if email already exists
        $checkQuery = "SELECT id FROM users WHERE email = :email";
        $checkStmt = $db->prepare($checkQuery);
        $checkStmt->bindValue(':email', $data->email);
        $checkStmt->execute();
        
        if ($checkStmt->fetch()) {
            echo json_encode(["success" => false, "error" => "El email ya está registrado"]);
            return;
        }

        // Create invitation record
        $db->exec("CREATE TABLE IF NOT EXISTS referral_invitations (
            id INT AUTO_INCREMENT PRIMARY KEY,
            referrer_id INT NOT NULL,
            email VARCHAR(255) NOT NULL,
            name VARCHAR(255),
            status ENUM('pending', 'accepted', 'expired') DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");

        $query = "INSERT INTO referral_invitations (referrer_id, email, name) VALUES (:referrer_id, :email, :name)";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':referrer_id', $userId);
        $stmt->bindValue(':email', $data->email);
        $stmt->bindValue(':name', $data->name);
        $stmt->execute();

        echo json_encode(["success" => true, "message" => "Invitación enviada"]);

    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>
