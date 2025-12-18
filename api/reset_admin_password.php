<?php
require_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

$email = 'manuelbg3244@gmail.com';
$new_password = 'Admin123!'; // Cambia esta contraseña

$hashed_password = password_hash($new_password, PASSWORD_BCRYPT);

$query = "UPDATE users SET password = :password WHERE email = :email";
$stmt = $db->prepare($query);
$stmt->bindParam(':password', $hashed_password);
$stmt->bindParam(':email', $email);

if($stmt->execute()) {
    echo "Contraseña actualizada correctamente para: " . $email;
    echo "<br>Nueva contraseña: " . $new_password;
    echo "<br><br><strong>ELIMINA ESTE ARCHIVO DESPUÉS DE USARLO</strong>";
} else {
    echo "Error al actualizar la contraseña";
}
?>
