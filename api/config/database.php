<?php
/**
 * Configuración de Base de Datos
 * Empresarios en Acción
 */

class Database {
    private $host = "localhost";
    private $db_name = "u979547041_enaccion";
    private $username = "u979547041_manuel";
    private $password = "785120369Ka!";
    public $conn;

    public function getConnection() {
        $this->conn = null;

        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name,
                $this->username,
                $this->password
            );
            $this->conn->exec("set names utf8");
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch(PDOException $exception) {
            echo "Error de conexión: " . $exception->getMessage();
        }

        return $this->conn;
    }
}
?>
