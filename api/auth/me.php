<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

try {
    include_once '../config/database.php';

    $database = new Database();
    $db = $database->getConnection();

    $headers = getallheaders();
    $token = null;

    foreach($headers as $key => $value) {
        if(strtolower($key) === 'authorization') {
            $token = str_replace('Bearer ', '', $value);
            break;
        }
    }

    if(!empty($token)) {
        $query = "SELECT id, email, role, name, company, avatar, initials, title, bio, 
                  location, phone, website, linkedin, industry, member_since, connections 
                  FROM users WHERE auth_token = ? LIMIT 1";
        
        $stmt = $db->prepare($query);
        $stmt->execute([$token]);
        
        if($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            http_response_code(200);
            echo json_encode(["success" => true, "user" => $row]);
        } else {
            http_response_code(401);
            echo json_encode(["success" => false, "error" => "Token invalido"]);
        }
    } else {
        http_response_code(401);
        echo json_encode(["success" => false, "error" => "Token no proporcionado"]);
    }
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>
