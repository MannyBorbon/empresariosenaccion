<?php
class EventsController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getEvents() {
        $upcoming = isset($_GET['upcoming']) && $_GET['upcoming'] === 'true';
        
        $query = "SELECT * FROM events";
        if ($upcoming) {
            $query .= " WHERE date >= CURRENT_DATE() ORDER BY date ASC LIMIT 5";
        } else {
            $query .= " ORDER BY date DESC";
        }

        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $events = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($events);
    }
}
?>
