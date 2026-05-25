<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
  http_response_code(200);
  exit;
}

$host = "localhost";
$user = "root";
$password = "";
$database = "car_tuning";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
  http_response_code(500);
  echo json_encode([
    "message" => "Database connection failed",
    "error" => $conn->connect_error
  ]);
  exit;
}
?>