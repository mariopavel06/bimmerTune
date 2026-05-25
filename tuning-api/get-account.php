<?php
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
  http_response_code(405);
  echo json_encode(["message" => "Method not allowed"]);
  exit;
}

$result = $conn->query("
  SELECT
    id,
    first_name,
    last_name,
    email,
    phone,
    street_address,
    city,
    state,
    zip_code,
    vehicles,
    terms_accepted,
    promotional_emails,
    created_at
  FROM accounts
  ORDER BY id DESC
");

$accounts = [];

while ($row = $result->fetch_assoc()) {
  $accounts[] = $row;
}

echo json_encode($accounts);

$conn->close();
?>