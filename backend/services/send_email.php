<?php
// 1. ตั้งค่า Headers (CORS)
$allowed_origin = getenv('CORS_ALLOWED_ORIGIN') ?: 'http://localhost:3000';
header("Access-Control-Allow-Origin: $allowed_origin");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// จัดการ Preflight Request (OPTIONS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// 2. เรียกใช้ Library (แบบวางข้างกัน)
// __DIR__ คือที่อยู่ของไฟล์นี้ ต่อด้วย /vendor/autoload.php
$autoloadPath = __DIR__ . '/vendor/autoload.php';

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

if (empty($vendorEmail) || !filter_var($vendorEmail, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["status" => "error", "message" => "อีเมลปลายทางไม่ถูกต้อง"]);
    exit;
}

$mail = new PHPMailer(true);

try {
    // 4. ตั้งค่า SMTP
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;

    $mail->Username   = getenv('SMTP_USERNAME') ?: '';
    $mail->Password   = getenv('SMTP_PASSWORD') ?: '';

    if (empty($mail->Username) || empty($mail->Password)) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "SMTP credentials not configured."]);
        exit;
    }

    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;
    $mail->CharSet    = 'UTF-8';

    // 5. ผู้ส่ง/ผู้รับ
    $mail->setFrom($mail->Username, 'E-Bidding System');
    $mail->addAddress($vendorEmail, $vendorName);

    // 6. ไฟล์แนบ (with size and type validation)
    $maxFileSize = 10 * 1024 * 1024; // 10 MB per file
    $allowedMimeTypes = [
        'application/pdf', 'image/jpeg', 'image/png', 'image/gif',
        'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];

    if (isset($_FILES['files'])) {
        $count = count($_FILES['files']['name']);
        for ($i = 0; $i < $count; $i++) {
            $tmpFilePath = $_FILES['files']['tmp_name'][$i];
            if ($tmpFilePath != "" && is_uploaded_file($tmpFilePath)) {
                if ($_FILES['files']['size'][$i] > $maxFileSize) {
                    continue;
                }
                $finfo = finfo_open(FILEINFO_MIME_TYPE);
                $mimeType = finfo_file($finfo, $tmpFilePath);
                finfo_close($finfo);
                if (!in_array($mimeType, $allowedMimeTypes, true)) {
                    continue;
                }
                $fileName = basename($_FILES['files']['name'][$i]);
                $mail->addAttachment($tmpFilePath, $fileName);
            }
        }
    }

    // 6.2 เพิ่มส่วนจัดการไฟล์เดิม (ที่ส่งมาเป็น URL)
    if (isset($_POST['existing_files'])) {
        foreach ($_POST['existing_files'] as $fileJson) {
            // แปลง JSON String กลับเป็น Array
            $fileData = json_decode($fileJson, true);

            if ($fileData && isset($fileData['url'])) {
                $url = $fileData['url'];
                $fileName = $fileData['name'] ?? 'attachment.pdf';

                // SSRF protection: only allow http/https and block internal IPs
                $parsed = parse_url($url);
                $scheme = $parsed['scheme'] ?? '';
                if (!in_array($scheme, ['http', 'https'], true)) {
                    continue;
                }
                $host = $parsed['host'] ?? '';
                $ip = gethostbyname($host);
                if (
                    $ip === $host ||
                    filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE) === false
                ) {
                    continue;
                }

                $fileContent = @file_get_contents($url);

                if ($fileContent !== false) {
                    // แนบไฟล์จาก Memory โดยตรง ไม่ต้อง save ลงเครื่อง
                    $mail->addStringAttachment($fileContent, $fileName);
                } else {
                    // กรณีโหลดไม่ได้ ให้แนบ Link ไปในเนื้อหาเมลแทน (กันพลาด)
                    $mail->Body .= "<br>Cannot attach file: <a href='$url'>$fileName</a>";
                }
            }
        }
    }
    // 7. เนื้อหา
    $mail->isHTML(true);
    $mail->Subject = $subject;
    // 7. แบบเดิม (ไม่ใช้ Template)
    //     $mail->Body    = "
    //         <h3>เรียน $vendorName</h3>
    //         <p>ทางบริษัทมีความประสงค์เชิญท่านเสนอราคา</p>
    //         <p><strong>เหตุผลที่เลือก :</strong> $reason</p>
    //         <hr>
    //         <p>จึงเรียนมาเพื่อโปรดพิจารณา</p>
    //     ";

    //     $mail->send();
    //     echo json_encode(["status" => "success", "message" => "ส่งอีเมลสำเร็จ"]);
    // } catch (Exception $e) {
    //     http_response_code(500);
    //     echo json_encode(["status" => "error", "message" => "ส่งไม่สำเร็จ: {$mail->ErrorInfo}"]);
    // }

    // 7.1 อ่านไฟล์ Template แบบ HTML
    //     $templatePath = __DIR__ . '/email_template.html';

    //     if (file_exists($templatePath)) {
    //         // อ่านเนื้อหาไฟล์ HTML เข้ามาในตัวแปร
    //         $bodyContent = file_get_contents($templatePath);

    //         // 7.2 แทนที่ตัวแปร (Placeholders) ด้วยข้อมูลจริง
    //         $bodyContent = str_replace('{{vendor_name}}', $vendorName, $bodyContent);
    //         $bodyContent = str_replace('{{reason}}', $reason, $bodyContent);
    //         $bodyContent = str_replace('{{year}}', date('Y'), $bodyContent);

    //         // กรณีที่มีลิงค์ไฟล์แนบเพิ่ม (จาก Logic Error เดิม)
    //         // เราอาจจะสร้างตัวแปรไว้รอรับ หรือต่อท้ายไปเลยก็ได้
    //         if (strpos($mail->Body, 'Cannot attach file') !== false) {
    //             // ถ้ามี Error เรื่องไฟล์แนบในโค้ดส่วนบน ให้เอามาต่อท้ายเนื้อหา
    //             $bodyContent .= "<br><hr>" . $mail->Body;
    //         }

    //         $mail->Body = $bodyContent;
    //     } else {
    //         // กรณีหาไฟล์ Template ไม่เจอ ให้ใช้ข้อความธรรมดา (Backup)
    //         $mail->Body = "<h3>เรียน $vendorName</h3><p>เหตุผล: $reason</p><p>(ไม่พบไฟล์ Template)</p>";
    //     }

    // 7.2 อ่านไฟล์ Template แบบ PHP
    $mail->isHTML(true);
    $mail->Subject = $subject;

    $templatePath = __DIR__ . '/email_template.php';

    if (file_exists($templatePath)) {

        // --- เริ่มเทคนิค Output Buffering ---
        ob_start(); // 1. เริ่มอัดเสียง (เก็บผลลัพธ์ไว้ใน Memory แทนการแสดงผลหน้าจอ)

        // 2. เรียกไฟล์ template เข้ามาทำงาน 
        // (ไฟล์นี้จะเห็นตัวแปร $vendorName, $reason ที่เราประกาศไว้ข้างบนได้ทันที)
        include $templatePath;

        // 3. หยุดอัด และเอาสิ่งที่อัดไว้มาใส่ตัวแปร $bodyContent
        $bodyContent = ob_get_clean();
        // --- จบเทคนิค ---

        // กรณีที่มี Error ไฟล์แนบ (Optional)
        if (isset($fileAttachError)) {
            $bodyContent .= "<br><hr>" . $fileAttachError;
        }

        $mail->Body = $bodyContent;
    } else {
        // Fallback กรณีหาไฟล์ไม่เจอ
        $mail->Body = "<h3>เรียน $vendorName</h3><p>เหตุผล: $reason</p>";
    }

    $mail->send();
    echo json_encode(["status" => "success", "message" => "ส่งอีเมลสำเร็จ"]);
} catch (Exception $e) {
    // ... (ส่วน Catch Error เหมือนเดิม) ...
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "ส่งไม่สำเร็จ: {$mail->ErrorInfo}"]);
}
