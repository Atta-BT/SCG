<?php
// src/controllers/AuctionController.php
require_once __DIR__ . '/../../services/db.php';

class AuctionController
{
    // --- 1. ฟังก์ชันดึงทั้งหมด (สำหรับหน้า Home) ---
    public function getAllAuctions()
    {
        global $conn;

        try {
            $sql = "SELECT 
                        b.Bidding_ID,
                        b.Job_ID,
                        b.Status_ID,
                        s.Status_Name,
                        
                        -- ดึงค่า WorkType_ID มาเผื่อดู (ใช้ ISNULL กันค่าว่าง)
                        ISNULL(jr.WorkType_ID, '-') AS WorkType_ID,

                        -- Logic แยกประเภท: 
                        -- เช็ค WorkType_ID ว่าตรงกับรหัสพิเศษหรือไม่ (ต้องแก้ '99' เป็นรหัสจริงของคุณ)
                        CASE 
                            WHEN CAST(jr.WorkType_ID AS NVARCHAR(50)) = 'BD' OR CAST(jr.WorkType_ID AS NVARCHAR(50)) = 'SD' THEN 'Special' 
                            ELSE 'Normal' 
                        END AS Bidding_Type

                    FROM [ebidding].[dbo].[Bidding] AS b
                    
                    -- Join Status (ภายใน DB เดียวกัน ปกติไม่มีปัญหา)
                    LEFT JOIN [ebidding].[dbo].[Bidding_Status] AS s  
                        ON b.Status_ID = s.Status_ID
                        
                    -- Join ข้าม Database แบบปลอดภัย
                    -- 1. ใช้ CAST(...) แปลงเป็น NVARCHAR ทั้งคู่
                    -- 2. ใช้ COLLATE DATABASE_DEFAULT แก้ปัญหาภาษาตีกัน
                    LEFT JOIN [jr].[dbo].[JR_Document] AS jr 
                        ON CAST(b.Job_ID AS NVARCHAR(100)) = CAST(jr.JR_Number AS NVARCHAR(100)) COLLATE DATABASE_DEFAULT

                    ORDER BY b.Bidding_ID DESC";

            $stmt = $conn->prepare($sql);
            $stmt->execute();
            $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

            header("Content-Type: application/json; charset=UTF-8");

            // ส่ง JSON กลับไป
            echo json_encode($result);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(array("error" => $e->getMessage()));
        }
    }

    // --- 2. ฟังก์ชันดึงรายตัว (ใช้ Logic เดียวกัน) ---
    public function getAuctionById($id)
    {
        global $conn;
        try {
            $sql = "SELECT 
                        b.Bidding_ID,
                        b.Job_ID,
                        b.Status_ID,
                        s.Status_Name,
                        
                        -- ดึง WorkType มาเช็ค
                        ISNULL(jr.WorkType_ID, '-') AS WorkType_ID,
                        
                        -- ✅ ใส่ Logic เดียวกับหน้า Home เป๊ะๆ
                        CASE 
                            WHEN CAST(jr.WorkType_ID AS NVARCHAR(50)) = 'BD' OR CAST(jr.WorkType_ID AS NVARCHAR(50)) = 'SD' THEN 'Special' 
                            ELSE 'Normal' 
                        END AS Bidding_Type

                    FROM [ebidding].[dbo].[Bidding] AS b
                    
                    LEFT JOIN [ebidding].[dbo].[Bidding_Status] AS s 
                        ON b.Status_ID = s.Status_ID
                    
                    -- ✅ Join ข้าม Database (Copy จาก getAllAuctions มาเลย)
                    LEFT JOIN [jr].[dbo].[JR_Document] AS jr 
                         ON CAST(b.Job_ID AS NVARCHAR(100)) = CAST(jr.JR_Number AS NVARCHAR(100)) COLLATE DATABASE_DEFAULT

                    WHERE b.Bidding_ID = :id";

            $stmt = $conn->prepare($sql);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);

            header("Content-Type: application/json; charset=UTF-8");

            if ($result) {
                echo json_encode($result);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Not found"));
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(array("error" => $e->getMessage()));
        }
    }
}