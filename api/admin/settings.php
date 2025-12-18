<?php
/**
 * API de Configuración - Admin
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, PUT, POST, OPTIONS");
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
    case 'PUT':
    case 'POST':
        handleSave($db);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function handleGet($db) {
    try {
        // Check if settings table exists
        $tableCheck = $db->query("SHOW TABLES LIKE 'settings'");
        if ($tableCheck->rowCount() === 0) {
            // Return default settings
            echo json_encode([
                "success" => true,
                "settings" => getDefaultSettings()
            ]);
            return;
        }

        $query = "SELECT setting_key, setting_value FROM settings";
        $stmt = $db->query($query);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        $settings = getDefaultSettings();
        foreach ($rows as $row) {
            $settings[$row['setting_key']] = $row['setting_value'];
        }

        echo json_encode([
            "success" => true,
            "settings" => $settings
        ]);

    } catch(PDOException $e) {
        echo json_encode([
            "success" => true,
            "settings" => getDefaultSettings()
        ]);
    }
}

function handleSave($db) {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!$data) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Datos inválidos"]);
        return;
    }

    try {
        // Check if settings table exists, create if not
        $tableCheck = $db->query("SHOW TABLES LIKE 'settings'");
        if ($tableCheck->rowCount() === 0) {
            $db->exec("CREATE TABLE settings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                setting_key VARCHAR(100) UNIQUE NOT NULL,
                setting_value TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )");
        }

        // Save each setting
        $query = "INSERT INTO settings (setting_key, setting_value) 
                  VALUES (:key, :value) 
                  ON DUPLICATE KEY UPDATE setting_value = :value2";
        $stmt = $db->prepare($query);

        foreach ($data as $key => $value) {
            if (is_bool($value)) {
                $value = $value ? '1' : '0';
            }
            $stmt->execute([
                ':key' => $key,
                ':value' => $value,
                ':value2' => $value
            ]);
        }

        echo json_encode([
            "success" => true,
            "message" => "Configuración guardada correctamente"
        ]);

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al guardar: " . $e->getMessage()
        ]);
    }
}

function getDefaultSettings() {
    return [
        'siteName' => 'Empresarios en Acción',
        'siteDescription' => 'Comunidad de empresarios comprometidos con el crecimiento',
        'contactEmail' => 'contacto@empresariosenaccion.com',
        'supportEmail' => 'soporte@empresariosenaccion.com',
        'timezone' => 'America/Mexico_City',
        'language' => 'es',
        'currency' => 'MXN',
        'emailNotifications' => true,
        'pushNotifications' => true,
        'weeklyReport' => true,
        'newMemberAlert' => true,
        'paymentAlert' => true,
        'smtpHost' => '',
        'smtpPort' => '587',
        'smtpUser' => '',
        'smtpPassword' => '',
        'twoFactorAuth' => false,
        'sessionTimeout' => '30',
        'primaryColor' => '#1e3a5f',
        'accentColor' => '#d4af37',
        'darkMode' => false,
    ];
}
?>
