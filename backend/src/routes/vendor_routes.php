<?php
// ไฟล์: src/routes/vendor_routes.php

require_once __DIR__ . '/../controllers/VendorController.php';

$vendorController = new VendorController();

// Logic สำหรับ Vendor
if ($action === 'get_vendors') {
    $category = $_GET['category'] ?? '';
    $vendorController->getActiveVendorsByCategory($category);
} else {
    // เผื่ออนาคตมี action อื่นๆ ของ vendor
}
?>