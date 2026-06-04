<?php
// ไฟล์: src/routes/api.php

// 1. HEADERS & CONFIG
$allowed_origin = getenv('CORS_ALLOWED_ORIGIN') ?: 'http://localhost:3000';
header("Access-Control-Allow-Origin: $allowed_origin");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

// Preflight Check
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Disable error display in production (log instead)
ini_set('display_errors', 0);
ini_set('log_errors', 1);
error_reporting(E_ALL);

try {
    $request_method = $_SERVER["REQUEST_METHOD"];
    $action = $_GET['action'] ?? '';
    $id = $_GET['id'] ?? null;

    if ($request_method !== 'GET') {
        throw new Exception("Method Not Allowed", 405);
    }
    
    if ($action === 'get_vendors') {
        require_once __DIR__ . '/vendor_routes.php';
        
    } else {
        require_once __DIR__ . '/auction_routes.php';
    }

} catch (Exception $e) {
    // 3. CENTRAL ERROR HANDLING
    http_response_code($e->getCode() ?: 500);
    echo json_encode([
        "error" => true,
        "message" => $e->getMessage()
    ]);
}
?>