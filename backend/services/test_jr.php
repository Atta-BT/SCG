<?php
// ไฟล์: test_jr.php
// WARNING: This file is for local development/debugging only.
// It MUST NOT be accessible in production environments.

// Block access unless explicitly enabled via environment variable
if (getenv('ENABLE_DEBUG_ENDPOINTS') !== 'true') {
    http_response_code(403);
    echo json_encode(["error" => "Forbidden"]);
    exit;
}

require_once 'db.php';

try {
    $sql = "SELECT TOP 1 * FROM [jr].[dbo].[JR_Document]";
    
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $result = $stmt->fetch(PDO::FETCH_ASSOC);

    header("Content-Type: application/json; charset=UTF-8");
    echo json_encode(["status" => "ok", "sample" => $result]);

} catch (PDOException $e) {
    error_log("test_jr.php error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["error" => "Database test failed."]);
}
?>