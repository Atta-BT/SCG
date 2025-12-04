<?php
// ไฟล์นี้จะมองเห็นตัวแปรทุกตัวที่ประกาศไว้ใน send_email.php ก่อนที่จะ include ไฟล์นี้
?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Invitation to Bid</title>
    <style>
        body { margin: 0; padding: 0; font-family: 'Sarabun', Arial, sans-serif; line-height: 1.6; background-color: #f4f6f8; }
        .container { width: 100%; max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        .header { background-color: #1a56db; color: #ffffff; padding: 30px 20px; text-align: center; }
        .content { padding: 30px 20px; color: #333333; }
        .info-box { background-color: #f8f9fa; border-left: 4px solid #1a56db; padding: 15px; margin: 20px 0; border-radius: 4px; }
        .footer { background-color: #f1f1f1; padding: 20px; text-align: center; font-size: 12px; color: #888888; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 style="margin:0; font-size: 24px;">จดหมายเชิญเข้าร่วมเสนอราคา</h1>
        </div>

        <div class="content">
            <p>เรียน <strong><?= htmlspecialchars($vendorName) ?></strong>,</p>
            
            <p>ทางบริษัทมีความประสงค์ขอเชิญท่านเข้าร่วมเสนอราคา...</p>

            <?php if (!empty($reason) && $reason !== '-'): ?>
                <div class="info-box">
                    <p style="margin: 0; font-size: 14px; color: #666;">รายละเอียด/เหตุผล:</p>
                    <p style="margin: 5px 0 0 0; font-weight: bold; font-size: 16px; color: #333;">
                        <?= htmlspecialchars($reason) ?>
                    </p>
                </div>
            <?php endif; ?>

            <p>จึงเรียนมาเพื่อโปรดพิจารณา</p>
        </div>

        <div class="footer">
            <p>&copy; <?= date('Y') ?> JR System. All rights reserved.</p>
        </div>
    </div>
</body>
</html>