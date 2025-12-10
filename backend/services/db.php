<?php
$serverName = "LOCALHOST";
$dbName = "ebidding";
$username = "sa";
$password = "12345678";

try {
    $conn = new PDO("sqlsrv:Server=$serverName;Database=$dbName", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
    exit();
}
