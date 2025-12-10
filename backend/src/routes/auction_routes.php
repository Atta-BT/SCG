<?php
// ไฟล์: src/routes/auction_routes.php

require_once __DIR__ . '/../controllers/AuctionController.php';

$auctionController = new AuctionController();

// 1. รับค่าจาก URL (ซึ่ง api.php ส่งผ่านมาให้แล้ว)
// ใช้ $_GET เพื่อความชัวร์ หรือใช้ตัวแปร $id ที่ api.php ประกาศไว้ก็ได้
// แต่บรรทัดนี้เขียนเผื่อไว้เพื่อให้ไฟล์นี้ทำงานได้ด้วยตัวเอง
$id = isset($_GET['id']) ? $_GET['id'] : null;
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