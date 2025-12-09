<?php
// src/routes/api.php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . '/../controllers/AuctionController.php';

$request_method = $_SERVER["REQUEST_METHOD"];

if ($request_method == 'GET') {
    $controller = new AuctionController();

    // เช็คว่า URL มี ?id=... ไหม
    if (isset($_GET['id']) && !empty($_GET['id'])) {
        // ถ้ามี ให้เรียกฟังก์ชันดึงรายตัว
        $controller->getAuctionById($_GET['id']);
    } else {
        // ถ้าไม่มี ให้ดึงทั้งหมด
        $controller->getAllAuctions();
    }
} else {
    http_response_code(405);
    echo json_encode(array("message" => "Method Not Allowed"));
}
