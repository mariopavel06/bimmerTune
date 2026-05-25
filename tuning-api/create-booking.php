<?php
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  http_response_code(405);
  echo json_encode(["message" => "Method not allowed"]);
  exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$name = $data["name"] ?? "";
$email = $data["email"] ?? "";
$phone = $data["phone"] ?? "";

$year = $data["year"] ?? "";
$model = $data["model"] ?? "";
$service = $data["service"] ?? "";
$modifications = $data["modifications"] ?? "";

$date = $data["date"] ?? "";
$time = $data["time"] ?? "";
$additional = $data["additional"] ?? "";

if (
  empty($name) ||
  empty($email) ||
  empty($phone) ||
  empty($year) ||
  empty($model) ||
  empty($service) ||
  empty($date) ||
  empty($time)
) {
  http_response_code(400);
  echo json_encode(["message" => "Missing required fields"]);
  exit;
}

/* Optional: prevent double bookings */
$checkStmt = $conn->prepare("
  SELECT id
  FROM bookings
  WHERE preferred_date = ? AND preferred_time = ?
");

$checkStmt->bind_param("ss", $date, $time);
$checkStmt->execute();
$checkResult = $checkStmt->get_result();

if ($checkResult->num_rows > 0) {
  http_response_code(409);
  echo json_encode(["message" => "This booking slot is already taken"]);
  exit;
}

$checkStmt->close();

$stmt = $conn->prepare("
  INSERT INTO bookings (
    full_name,
    email,
    phone,
    vehicle_year,
    vehicle_model,
    service,
    modifications,
    preferred_date,
    preferred_time,
    additional_message
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
");

$stmt->bind_param(
  "sssissssss",
  $name,
  $email,
  $phone,
  $year,
  $model,
  $service,
  $modifications,
  $date,
  $time,
  $additional
);

if ($stmt->execute()) {
  http_response_code(201);
  echo json_encode([
    "message" => "Booking saved successfully",
    "bookingId" => $stmt->insert_id
  ]);
} else {
  http_response_code(500);
  echo json_encode([
    "message" => "Something went wrong on the server",
    "error" => $stmt->error
  ]);
}

$stmt->close();
$conn->close();
?>