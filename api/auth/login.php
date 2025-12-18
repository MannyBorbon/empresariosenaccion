<?php
/**
 * API de Login
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->email) && !empty($data->password)) {
    
    $query = "SELECT id, email, password, role, name, company, avatar, initials, title, bio, 
              location, phone, website, linkedin, industry, member_since, connections 
              FROM users WHERE email = :email LIMIT 1";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(":email", $data->email);
    $stmt->execute();
    
    if($stmt->rowCount() > 0) {
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        
        // Verificar contraseña (usar password_verify en producción)
        if(password_verify($data->password, $row['password']) || $data->password === $row['password']) {
            
            // Remover password del resultado
            unset($row['password']);
            
            // Generar token simple (usar JWT en producción)
            $token = bin2hex(random_bytes(32));
            
            // Guardar token en sesión o base de datos
            $updateToken = "UPDATE users SET auth_token = :token WHERE id = :id";
            $stmtToken = $db->prepare($updateToken);
            $stmtToken->bindParam(":token", $token);
            $stmtToken->bindParam(":id", $row['id']);
            $stmtToken->execute();
            
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Login exitoso",
                "user" => $row,
                "token" => $token
            ]);
        } else {
            http_response_code(401);
            echo json_encode([
                "success" => false,
                "error" => "Contraseña incorrecta"
            ]);
        }
    } else {
        http_response_code(401);
        echo json_encode([
            "success" => false,
            "error" => "Usuario no encontrado"
        ]);
    }
} else {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "error" => "Email y contraseña son requeridos"
    ]);
}
?>
