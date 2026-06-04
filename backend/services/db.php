<?php
$serverName = getenv('DB_HOST') ?: 'LOCALHOST';
$dbName = getenv('DB_NAME') ?: 'ebidding';
$username = getenv('DB_USER') ?: '';
$password = getenv('DB_PASS') ?: '';

if (empty($username) || empty($password)) {
    http_response_code(500);
    echo json_encode(["error" => "Database configuration is incomplete."]);
    exit();
}

try {
    $conn = new PDO("sqlsrv:Server=$serverName;Database=$dbName", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    error_log("DB connection failed: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed."]);
    exit();
}
