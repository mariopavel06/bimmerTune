<?php
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
  http_response_code(405);
  echo json_encode(["message" => "Method not allowed"]);
  exit;
}

$result = $conn->query("SELECT * FROM bookings ORDER BY id DESC");

$bookings = [];

while ($row = $result->fetch_assoc()) {
  $bookings[] = $row;
}

echo json_encode($bookings);

$conn->close();
?>