<?php
// ไฟล์: test_jr.php
require_once 'db.php'; // เรียกไฟล์เชื่อมต่อ DB ของคุณ

try {
    // ลอง Query ง่ายๆ ไปที่ Database jr โดยตรง
    $sql = "SELECT TOP 1 * FROM [jr].[dbo].[JR_Document]";
    
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $result = $stmt->fetch(PDO::FETCH_ASSOC);

    echo "<h1>✅ เชื่อมต่อ Database 'jr' สำเร็จ!</h1>";
    echo "<pre>";
    print_r($result);
    echo "</pre>";

} catch (PDOException $e) {
    error_log("test_jr.php database error: " . $e->getMessage());
    echo "<h1>เกิดข้อผิดพลาดในการเชื่อมต่อฐานข้อมูล</h1>";
    echo "<p>กรุณาตรวจสอบการตั้งค่าการเชื่อมต่อและลองอีกครั้ง</p>";
}
?>