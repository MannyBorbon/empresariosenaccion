<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

echo json_encode([
    "message" => "API Test Successful",
    "timestamp" => date('Y-m-d H:i:s'),
    "status" => "OK"
]);
?>
