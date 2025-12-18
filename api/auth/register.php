<?php
/**
 * API de Registro de Usuario
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Método no permitido"]);
    exit();
}

include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

// Validaciones
if (empty($data->email) || empty($data->password) || empty($data->name)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Email, contraseña y nombre son requeridos"]);
    exit();
}

$email = filter_var($data->email, FILTER_SANITIZE_EMAIL);
$password = $data->password;
$name = htmlspecialchars(strip_tags($data->name));
$company = isset($data->company) ? htmlspecialchars(strip_tags($data->company)) : null;
$phone = isset($data->phone) ? htmlspecialchars(strip_tags($data->phone)) : null;
$referralCode = isset($data->referral_code) ? htmlspecialchars(strip_tags($data->referral_code)) : null;

// Validar email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Email inválido"]);
    exit();
}

// Validar contraseña
if (strlen($password) < 6) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "La contraseña debe tener al menos 6 caracteres"]);
    exit();
}

try {
    // Verificar si el email ya existe
    $checkQuery = "SELECT id FROM users WHERE email = :email";
    $checkStmt = $db->prepare($checkQuery);
    $checkStmt->bindValue(':email', $email);
    $checkStmt->execute();
    
    if ($checkStmt->fetch()) {
        http_response_code(409);
        echo json_encode(["success" => false, "message" => "El email ya está registrado"]);
        exit();
    }

    // Buscar referidor si hay código
    $referredBy = null;
    if ($referralCode) {
        $refQuery = "SELECT id FROM users WHERE referral_code = :code";
        $refStmt = $db->prepare($refQuery);
        $refStmt->bindValue(':code', $referralCode);
        $refStmt->execute();
        $referrer = $refStmt->fetch(PDO::FETCH_ASSOC);
        if ($referrer) {
            $referredBy = $referrer['id'];
        }
    }

    // Generar código de referido único
    $userReferralCode = strtoupper(substr(md5($email . time()), 0, 8));

    // Generar iniciales
    $nameParts = explode(' ', $name);
    $initials = '';
    foreach ($nameParts as $part) {
        $initials .= strtoupper(substr($part, 0, 1));
    }
    $initials = substr($initials, 0, 2);

    // Hash de contraseña
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Insertar usuario
    $query = "INSERT INTO users (email, password, name, company, phone, initials, role, status, referral_code, referred_by, created_at) 
              VALUES (:email, :password, :name, :company, :phone, :initials, 'member', 'pending', :referral_code, :referred_by, NOW())";
    
    $stmt = $db->prepare($query);
    $stmt->bindValue(':email', $email);
    $stmt->bindValue(':password', $hashedPassword);
    $stmt->bindValue(':name', $name);
    $stmt->bindValue(':company', $company);
    $stmt->bindValue(':phone', $phone);
    $stmt->bindValue(':initials', $initials);
    $stmt->bindValue(':referral_code', $userReferralCode);
    $stmt->bindValue(':referred_by', $referredBy);
    $stmt->execute();

    $userId = $db->lastInsertId();

    // Si hay referidor, agregar puntos
    if ($referredBy) {
        // Crear tabla de puntos si no existe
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

        // Agregar puntos al referidor
        $pointsQuery = "INSERT INTO user_points (user_id, points, type, reason, reference_type, reference_id) 
                        VALUES (:user_id, 50, 'earned', 'Referido registrado', 'referral', :ref_id)";
        $pointsStmt = $db->prepare($pointsQuery);
        $pointsStmt->bindValue(':user_id', $referredBy);
        $pointsStmt->bindValue(':ref_id', $userId);
        $pointsStmt->execute();
    }

    http_response_code(201);
    echo json_encode([
        "success" => true,
        "message" => "Registro exitoso. Tu cuenta está pendiente de aprobación.",
        "user_id" => $userId
    ]);

} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Error al registrar: " . $e->getMessage()
    ]);
}
?>
