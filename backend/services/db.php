<?php
$serverName = "LOCALHOST";
$dbName = "ebidding";
$username = "sa";
$password = "12345678";

try {
    $conn = new PDO("sqlsrv:Server=$serverName;Database=$dbName", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    header("Content-Type: application/json; charset=UTF-8");
    http_response_code(500);
    error_log("Database connection failed: " . $e->getMessage());
    echo json_encode([
        "error" => true,
        "message" => "ไม่สามารถเชื่อมต่อฐานข้อมูลได้"
    ]);
    exit();
}
