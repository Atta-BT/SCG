<?php
// ไฟล์: src/routes/auction_routes.php

require_once __DIR__ . '/../controllers/AuctionController.php';

$auctionController = new AuctionController();

// 1. รับค่าจาก URL และ validate
$id = isset($_GET['id']) ? filter_var($_GET['id'], FILTER_VALIDATE_INT) : null;
if (isset($_GET['id']) && $id === false) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid ID parameter."]);
    exit;
}
$isCompleted = isset($_GET['completed']) && $_GET['completed'] == 'true';

// 2. แยกเงื่อนไข
if ($isCompleted && !empty($id)) {
    // ถ้า React ส่ง completed=true มา -> ดึงข้อมูลผู้ชนะ
    $auctionController->getCompletedJobDetail($id);

} elseif (!empty($id)) {
    // ถ้างานปกติ -> ดึงข้อมูลงาน
    $auctionController->getAuctionById($id);

} else {
    // ถ้าไม่มี ID -> ดึงทั้งหมด
    $auctionController->getAllAuctions();
}
?>