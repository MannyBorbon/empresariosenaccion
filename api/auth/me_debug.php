<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: *");
header("Content-Type: text/plain; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

try {
    echo "Step 1: Starting\n";

    include_once '../config/database.php';
    echo "Step 2: Database included\n";

    $database = new Database();
    echo "Step 3: Database object created\n";

    $db = $database->getConnection();
    echo "Step 4: Connection obtained\n";

    $headers = getallheaders();
    echo "Step 5: Headers received\n";

    $token = null;
    foreach($headers as $key => $value) {
        if(strtolower($key) === 'authorization') {
            $token = str_replace('Bearer ', '', $value);
            break;
        }
    }
    echo "Step 6: Token: " . ($token ? $token : "NONE") . "\n";

    if(!empty($token)) {
        $query = "SELECT id, email, role, name FROM users WHERE auth_token = ? LIMIT 1";
        echo "Step 7: Query prepared\n";
        
        $stmt = $db->prepare($query);
        $stmt->execute([$token]);
        echo "Step 8: Query executed\n";
        
        $count = $stmt->rowCount();
        echo "Step 9: Row count: " . $count . "\n";
        
        if($count > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            echo "Step 10: User found: " . json_encode($row) . "\n";
        } else {
            echo "Step 10: No user found with this token\n";
        }
    } else {
        echo "No token provided\n";
    }
} catch(Exception $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
?>
