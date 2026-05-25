<?php
require_once "db.php";

$date = $_GET["date"] ?? "";
$time = $_GET["time"] ?? "";

if (empty($date) || empty($time)) {
  http_response_code(400);
  echo json_encode(["message" => "Date and time are required"]);
  exit;
}

$stmt = $conn->prepare("
  SELECT id
  FROM bookings
  WHERE preferred_date = ? AND preferred_time = ?
");

$stmt->bind_param("ss", $date, $time);
$stmt->execute();

$result = $stmt->get_result();

$available = $result->num_rows === 0;

echo json_encode([
  "available" => $available,
  "message" => $available
    ? "This booking slot is available"
    : "This booking slot is already taken"
]);

$stmt->close();
$conn->close();
?>