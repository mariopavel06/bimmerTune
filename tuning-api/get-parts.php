<?php
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
  http_response_code(405);
  echo json_encode(["message" => "Method not allowed"]);
  exit;
}

$category = $_GET["category"] ?? "All";

if ($category === "All") {
  $stmt = $conn->prepare("
    SELECT * 
    FROM parts 
    ORDER BY id ASC
  ");
} else {
  $stmt = $conn->prepare("
    SELECT * 
    FROM parts 
    WHERE category = ?
    ORDER BY id ASC
  ");

  $stmt->bind_param("s", $category);
}

$stmt->execute();

$result = $stmt->get_result();

$parts = [];

while ($row = $result->fetch_assoc()) {
  $parts[] = $row;
}

echo json_encode($parts);

$stmt->close();
$conn->close();
?>