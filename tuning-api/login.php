<?php
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  http_response_code(405);
  echo json_encode(["message" => "Method not allowed"]);
  exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$email = $data["email"] ?? "";
$password = $data["password"] ?? "";

if (empty($email) || empty($password)) {
  http_response_code(400);
  echo json_encode(["message" => "Email and password are required"]);
  exit;
}

$stmt = $conn->prepare("
  SELECT 
    id,
    first_name,
    last_name,
    email,
    password_hash
  FROM accounts
  WHERE email = ?
  LIMIT 1
");

$stmt->bind_param("s", $email);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows === 0) {
  http_response_code(401);
  echo json_encode(["message" => "Invalid email or password"]);
  exit;
}

$user = $result->fetch_assoc();

if (!password_verify($password, $user["password_hash"])) {
  http_response_code(401);
  echo json_encode(["message" => "Invalid email or password"]);
  exit;
}

echo json_encode([
  "message" => "Login successful",
  "user" => [
    "id" => $user["id"],
    "firstName" => $user["first_name"],
    "lastName" => $user["last_name"],
    "email" => $user["email"]
  ]
]);

$stmt->close();
$conn->close();
?>