<?php
/**
 * API de Gestión de Eventos - Admin
 * Empresarios en Acción
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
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
    case 'POST':
        handlePost($db);
        break;
    case 'PUT':
        handlePut($db);
        break;
    case 'DELETE':
        handleDelete($db);
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

function handleGet($db) {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    $status = isset($_GET['status']) ? $_GET['status'] : null;
    $upcoming = isset($_GET['upcoming']) ? true : false;
    
    try {
        if ($id) {
            // Obtener evento específico con asistentes
            $query = "SELECT e.*, 
                      (SELECT COUNT(*) FROM event_attendees WHERE event_id = e.id) as registered
                      FROM events e WHERE e.id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindValue(':id', $id);
            $stmt->execute();
            $event = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($event) {
                // Obtener asistentes
                $attendeesQuery = "SELECT u.id, u.name, u.email, u.company, u.initials, ea.status, ea.registered_at
                                   FROM event_attendees ea
                                   JOIN users u ON ea.user_id = u.id
                                   WHERE ea.event_id = :event_id
                                   ORDER BY ea.registered_at DESC";
                $attendeesStmt = $db->prepare($attendeesQuery);
                $attendeesStmt->bindValue(':event_id', $id);
                $attendeesStmt->execute();
                $event['attendees'] = $attendeesStmt->fetchAll(PDO::FETCH_ASSOC);
                
                http_response_code(200);
                echo json_encode(["success" => true, "event" => $event]);
            } else {
                http_response_code(404);
                echo json_encode(["success" => false, "error" => "Evento no encontrado"]);
            }
            return;
        }
        
        // Listar todos los eventos
        $query = "SELECT e.*, 
                  (SELECT COUNT(*) FROM event_attendees WHERE event_id = e.id) as registered
                  FROM events e WHERE 1=1";
        
        if ($status) {
            $query .= " AND e.status = :status";
        }
        
        if ($upcoming) {
            $query .= " AND e.date >= CURDATE()";
        }
        
        $query .= " ORDER BY e.date ASC";
        
        $stmt = $db->prepare($query);
        if ($status) {
            $stmt->bindValue(':status', $status);
        }
        $stmt->execute();
        
        $events = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "events" => $events,
            "total" => count($events)
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al obtener eventos: " . $e->getMessage()
        ]);
    }
}

function handlePost($db) {
    $data = json_decode(file_get_contents("php://input"));
    
    if (empty($data->title) || empty($data->date)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Título y fecha son requeridos"]);
        return;
    }
    
    try {
        $query = "INSERT INTO events (title, description, date, time, location, address, 
                  max_attendees, image, status, created_by)
                  VALUES (:title, :description, :date, :time, :location, :address,
                  :max_attendees, :image, :status, :created_by)";
        
        $stmt = $db->prepare($query);
        $stmt->bindValue(':title', $data->title);
        $stmt->bindValue(':description', $data->description ?? null);
        $stmt->bindValue(':date', $data->date);
        $stmt->bindValue(':time', $data->time ?? null);
        $stmt->bindValue(':location', $data->location ?? null);
        $stmt->bindValue(':address', $data->address ?? null);
        $stmt->bindValue(':max_attendees', $data->capacity ?? $data->max_attendees ?? 50);
        $stmt->bindValue(':image', $data->image ?? null);
        $stmt->bindValue(':status', $data->status ?? 'upcoming');
        $stmt->bindValue(':created_by', $data->created_by ?? null);
        
        $stmt->execute();
        $newId = $db->lastInsertId();
        
        http_response_code(201);
        echo json_encode([
            "success" => true,
            "message" => "Evento creado exitosamente",
            "id" => $newId
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al crear evento: " . $e->getMessage()
        ]);
    }
}

function handlePut($db) {
    $data = json_decode(file_get_contents("php://input"));
    
    if (empty($data->id)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID es requerido"]);
        return;
    }
    
    try {
        $query = "UPDATE events SET 
                  title = :title,
                  description = :description,
                  date = :date,
                  time = :time,
                  location = :location,
                  address = :address,
                  max_attendees = :max_attendees,
                  image = :image,
                  status = :status
                  WHERE id = :id";
        
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $data->id);
        $stmt->bindValue(':title', $data->title);
        $stmt->bindValue(':description', $data->description ?? null);
        $stmt->bindValue(':date', $data->date);
        $stmt->bindValue(':time', $data->time ?? null);
        $stmt->bindValue(':location', $data->location ?? null);
        $stmt->bindValue(':address', $data->address ?? null);
        $stmt->bindValue(':max_attendees', $data->capacity ?? $data->max_attendees ?? 50);
        $stmt->bindValue(':image', $data->image ?? null);
        $stmt->bindValue(':status', $data->status ?? 'upcoming');
        
        $stmt->execute();
        
        http_response_code(200);
        echo json_encode([
            "success" => true,
            "message" => "Evento actualizado exitosamente"
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al actualizar evento: " . $e->getMessage()
        ]);
    }
}

function handleDelete($db) {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    
    if (!$id) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "ID es requerido"]);
        return;
    }
    
    try {
        $query = "DELETE FROM events WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindValue(':id', $id);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Evento eliminado exitosamente"
            ]);
        } else {
            http_response_code(404);
            echo json_encode([
                "success" => false,
                "error" => "Evento no encontrado"
            ]);
        }
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => "Error al eliminar evento: " . $e->getMessage()
        ]);
    }
}
?>
