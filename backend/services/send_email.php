<?php
// 1. ตั้งค่า Headers (CORS) ให้ React เข้าถึงได้
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// จัดการ Preflight Request (OPTIONS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// 2. เรียกใช้ Library (แบบวางข้างกัน)
// __DIR__ คือที่อยู่ของไฟล์นี้ ต่อด้วย /vendor/autoload.php
$autoloadPath = __DIR__ . '/../vendor/autoload.php';

if (file_exists($autoloadPath)) {
    require $autoloadPath;
} else {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "ไม่พบไฟล์ vendor/autoload.php กรุณา Copy โฟลเดอร์ vendor มาวางไว้ที่เดียวกับไฟล์นี้"]);
    exit;
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Invalid Request Method"]);
    exit;
}

// 3. รับค่า
$vendorName = $_POST['vendor_name'] ?? 'ผู้รับเหมา';
$vendorEmail = $_POST['vendor_email'] ?? '';
$reason = $_POST['reason'] ?? '-';
$subject = "ขอเชิญเสนอราคา (E-Bidding)";

if (empty($vendorEmail)) {
    echo json_encode(["status" => "error", "message" => "ไม่พบอีเมลปลายทาง"]);
    exit;
}

$mail = new PHPMailer(true);

try {
    // 4. ตั้งค่า SMTP
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;

    // -------------------------------------------------------
    // ⚠️ อย่าลืมใส่อีเมลและรหัสผ่านแอปของคุณที่นี่
    $mail->Username   = 'autta9k@gmail.com';
    $mail->Password   = 'mipb hzad ltzo gotj';
    // -------------------------------------------------------

    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;
    $mail->CharSet    = 'UTF-8';

    // 5. ผู้ส่ง/ผู้รับ
    $mail->setFrom('autta9k@gmail.com', 'E-Bidding System');
    $mail->addAddress($vendorEmail, $vendorName);

    // 6. ไฟล์แนบ
    if (isset($_FILES['files'])) {
        $count = count($_FILES['files']['name']);
        for ($i = 0; $i < $count; $i++) {
            $tmpFilePath = $_FILES['files']['tmp_name'][$i];
            if ($tmpFilePath != "" && is_uploaded_file($tmpFilePath)) {
                $fileName = $_FILES['files']['name'][$i];
                $mail->addAttachment($tmpFilePath, $fileName);
            }
        }
    }

    // 7. เนื้อหา
    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body    = "
        <h3>เรียน $vendorName</h3>
        <p>ทางบริษัทมีความประสงค์เชิญท่านเสนอราคา...</p>
        <p><strong>เหตุผลที่เลือก (วิธีพิเศษ):</strong> $reason</p>
        <hr>
        <p>จึงเรียนมาเพื่อโปรดพิจารณา</p>
    ";

    $mail->send();
    echo json_encode(["status" => "success", "message" => "ส่งอีเมลสำเร็จ"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "ส่งไม่สำเร็จ: {$mail->ErrorInfo}"]);
}
