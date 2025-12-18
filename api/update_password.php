<?php
header("Content-Type: application/json; charset=UTF-8");

include_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

// Generar hash bcrypt para la contraseña
$password = "785120369";
$hash = password_hash($password, PASSWORD_BCRYPT);

// Actualizar en la base de datos
$query = "UPDATE users SET password = :password WHERE email = :email";
$stmt = $db->prepare($query);
$stmt->bindParam(":password", $hash);
$email = "manuelbg3244@gmail.com";
$stmt->bindParam(":email", $email);

if($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Password actualizado correctamente",
        "email" => $email,
        "new_hash" => $hash,
        "rows_affected" => $stmt->rowCount()
    ]);
} else {
    echo json_encode([
        "success" => false,
        "error" => "Error al actualizar",
        "details" => $stmt->errorInfo()
    ]);
}
?>
