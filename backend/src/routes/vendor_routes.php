<?php
// ไฟล์: src/routes/vendor_routes.php

require_once __DIR__ . '/../controllers/VendorController.php';

$vendorController = new VendorController();

// Logic สำหรับ Vendor
if ($action === 'get_vendors') {
    $category = $_GET['category'] ?? '';
    $vendorController->getActiveVendorsByCategory($category);
} else {
    http_response_code(400);
    echo json_encode([
        "error" => true,
        "message" => "Unknown vendor action: " . htmlspecialchars($action)
    ]);
}
?>