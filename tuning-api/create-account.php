<?php
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  http_response_code(405);
  echo json_encode(["message" => "Method not allowed"]);
  exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
  http_response_code(400);
  echo json_encode(["message" => "Invalid JSON"]);
  exit;
}

$firstName = $data["firstName"] ?? "";
$lastName = $data["lastName"] ?? "";
$email = $data["email"] ?? "";
$phone = $data["phone"] ?? "";

$address = $data["address"] ?? "";
$city = $data["city"] ?? "";
$state = $data["state"] ?? "";
$zip = $data["zip"] ?? "";

$vehicle = $data["vehicle"] ?? "";

$password = $data["password"] ?? "";
$confirmationPassword = $data["confirmationPassword"] ?? "";

$terms = $data["terms"] ?? "";
$promotionalEmails = $data["promotionalEmails"] ?? "";

if ($password !== $confirmationPassword) {
  http_response_code(400);
  echo json_encode(["message" => "Passwords do not match"]);
  exit;
}

if (empty($terms)) {
  http_response_code(400);
  echo json_encode([
    "message" => "You must accept the Terms of Service and Privacy Policy"
  ]);
  exit;
}

if (
  empty($firstName) ||
  empty($lastName) ||
  empty($email) ||
  empty($password)
) {
  http_response_code(400);
  echo json_encode(["message" => "Missing required fields"]);
  exit;
}

$passwordHash = password_hash($password, PASSWORD_DEFAULT);

$termsAccepted = !empty($terms) ? 1 : 0;
$promotionalAccepted = !empty($promotionalEmails) ? 1 : 0;

$stmt = $conn->prepare("
  INSERT INTO accounts (
    first_name,
    last_name,
    email,
    phone,
    street_address,
    city,
    state,
    zip_code,
    vehicles,
    password_hash,
    terms_accepted,
    promotional_emails
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
");

if (!$stmt) {
  http_response_code(500);
  echo json_encode([
    "message" => "Prepare failed",
    "error" => $conn->error
  ]);
  exit;
}

$stmt->bind_param(
  "ssssssssssii",
  $firstName,
  $lastName,
  $email,
  $phone,
  $address,
  $city,
  $state,
  $zip,
  $vehicle,
  $passwordHash,
  $termsAccepted,
  $promotionalAccepted
);

if ($stmt->execute()) {
  http_response_code(201);
  echo json_encode([
    "message" => "Account created successfully",
    "accountId" => $stmt->insert_id
  ]);
} else {
  if ($conn->errno === 1062) {
    http_response_code(409);
    echo json_encode([
      "message" => "An account with this email already exists"
    ]);
  } else {
    http_response_code(500);
    echo json_encode([
      "message" => "Something went wrong on the server",
      "error" => $stmt->error
    ]);
  }
}

$stmt->close();
$conn->close();
?>