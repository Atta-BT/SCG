<?php
// get_users.php

// 1. อนุญาตให้ Frontend (เช่น React ที่รันคนละ Port) เข้าถึงได้ (CORS)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// 2. เรียกไฟล์เชื่อมต่อฐานข้อมูล
require_once 'db.php';

try {
    // 3. เขียนคำสั่ง SQL (เปลี่ยนชื่อ Table ตามจริง)
    $sql = "SELECT JR_Number FROM [jr].[dbo].[JR_Document]";
    
    // 4. Prepare และ Execute statement
    $stmt = $conn->prepare($sql);
    $stmt->execute();

    // 5. ดึงข้อมูลทั้งหมดออกมาเป็น Array
    $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // 6. ส่งข้อมูลกลับเป็น JSON
    if (count($result) > 0) {
        // HTTP 200 OK
        http_response_code(200); 
        echo json_encode($result);
    } else {
        // กรณีไม่พบข้อมูล
        echo json_encode(array("message" => "No records found."));
    }

} catch(PDOException $e) {
    // กรณี Query ผิดพลาด
    http_response_code(500);
    echo json_encode(array("error" => $e->getMessage()));
}
?>