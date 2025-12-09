<?php
// db.php

$serverName = "LOCALHOST"; // หรือ IP Address เช่น 192.168.1.50
$dbName = "ebidding"; // ชื่อ Database ใน SSMS
$username = "sa"; // Username ของ SQL Server
$password = "12345678"; // Password ของ SQL Server

try {
    // สร้างการเชื่อมต่อผ่าน PDO
    $conn = new PDO("sqlsrv:Server=$serverName;Database=$dbName", $username, $password);
    
    // ตั้งค่า Error Mode ให้แสดง Exception เมื่อมี error
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // echo "Connected successfully"; // เอาไว้เทสว่าเชื่อมติดไหม
} catch(PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
    exit(); // จบการทำงานถ้าต่อไม่ได้
}
?>