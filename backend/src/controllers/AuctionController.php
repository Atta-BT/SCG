<?php
// src/controllers/AuctionController.php
require_once __DIR__ . '/../../services/db.php';

class AuctionController
{
    // --- 1. ฟังก์ชันดึงทั้งหมด ---
    public function getAllAuctions()
    {
        global $conn;
        try {
            // $sql = "SELECT 
            //             b.Bidding_ID,
            //             b.Job_ID,
            //             b.Status_ID,
            //             s.Status_Name,
            //             ISNULL(jr.WorkType_ID, '-') AS WorkType_ID,
            //             CASE 
            //                 WHEN CAST(jr.WorkType_ID AS NVARCHAR(50)) IN ('BD', 'SD') THEN 'Special' 
            //                 ELSE 'Normal' 
            //             END AS Bidding_Type,
            //             ISNULL(jr.JR_Title, '-') AS materials
            //         FROM [ebidding].[dbo].[Bidding] AS b
            //         LEFT JOIN [ebidding].[dbo].[Bidding_Status] AS s ON b.Status_ID = s.Status_ID
            //         LEFT JOIN [jr].[dbo].[JR_Document] AS jr ON CAST(b.Job_ID AS NVARCHAR(100)) = CAST(jr.JR_Number AS NVARCHAR(100)) COLLATE DATABASE_DEFAULT
            //         ORDER BY b.Bidding_ID DESC";
            $sql = "SELECT 
                        JR_ID,
                        JR_Number,
                        Job_Description,
                        Current_Status,
                        JR_Title,
                        WorkType_ID
                    FROM [jr].[dbo].[JR_Document] 
                    where Current_Status = 5
                    ORDER BY JR_ID DESC";
                    
            // $sql = "SELECT 
            //             b.Bidding_ID,
            //             b.Job_ID,
            //             b.Status_ID,
            //             s.Status_Name,
            //             q.Method_Type_ID,
            //             qmt.Method_Name,
            //             ISNULL(jr.JR_Title, '-') AS materials
            //         FROM [ebidding].[dbo].[Bidding] AS b
            //         LEFT JOIN [ebidding].[dbo].[Quotation] AS q 
            //             ON b.Bidding_ID = q.Bidding_ID
            //         LEFT JOIN [ebidding].[dbo].[Quotation_Method_Type] AS qmt 
            //             ON q.Method_Type_ID = qmt.Method_Type_ID
            //         LEFT JOIN [ebidding].[dbo].[Bidding_Status] AS s 
            //             ON b.Status_ID = s.Status_ID
            //         LEFT JOIN [jr].[dbo].[JR_Document] AS jr 
            //             ON CAST(b.Job_ID AS NVARCHAR(100)) = CAST(jr.JR_Number AS NVARCHAR(100)) COLLATE DATABASE_DEFAULT

            //         ORDER BY b.Bidding_ID DESC";

            $stmt = $conn->prepare($sql);
            $stmt->execute();
            $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

            header("Content-Type: application/json; charset=UTF-8");
            echo json_encode($result);
        } catch (PDOException $e) {
            error_log("getAllAuctions error: " . $e->getMessage());
            http_response_code(500);
            echo json_encode(array("error" => "An internal error occurred."));
        }
    }

    // --- 2. ฟังก์ชันดึงรายตัว ---
    public function getAuctionById($id)
    {
        global $conn;
        try {
            // $sql = "SELECT 
            //             b.Bidding_ID,
            //             b.Job_ID,
            //             b.Status_ID,
            //             s.Status_Name,
            //             ISNULL(jr.WorkType_ID, '-') AS WorkType_ID,
            //             CASE 
            //                 WHEN CAST(jr.WorkType_ID AS NVARCHAR(50)) IN ('BD', 'SD') THEN 'Special' 
            //                 ELSE 'Normal' 
            //             END AS Bidding_Type
            //         FROM [ebidding].[dbo].[Bidding] AS b                   
            //         LEFT JOIN [ebidding].[dbo].[Bidding_Status] AS s ON b.Status_ID = s.Status_ID
            //         LEFT JOIN [jr].[dbo].[JR_Document] AS jr ON CAST(b.Job_ID AS NVARCHAR(100)) = CAST(jr.JR_Number AS NVARCHAR(100)) COLLATE DATABASE_DEFAULT
            //         WHERE b.Bidding_ID = :id";

            // $sql = "SELECT 
            //                 b.Bidding_ID,
            //                 b.Job_ID,
            //                 b.Status_ID,      
            //                 q.Method_Type_ID,
            //                 qmt.Method_Name,
            //                 s.Status_Name,
            //                 ISNULL(jr.JR_Title, '-') AS materials                                        
            //             FROM [ebidding].[dbo].[Bidding] AS b              
            //             LEFT JOIN [ebidding].[dbo].[Quotation] AS q 
            //                 ON b.Bidding_ID = q.Bidding_ID
            //             LEFT JOIN [ebidding].[dbo].[Quotation_Method_Type] AS qmt 
            //                 ON q.Method_Type_ID = qmt.Method_Type_ID
            //             LEFT JOIN [jr].[dbo].[JR_Document] AS jr 
            //                 ON CAST(b.Job_ID AS NVARCHAR(100)) = CAST(jr.JR_Number AS NVARCHAR(100)) COLLATE DATABASE_DEFAULT
            //             LEFT JOIN [ebidding].[dbo].[Bidding_Status] AS s 
            //                 ON b.Status_ID = s.Status_ID
            //             WHERE b.Bidding_ID = :id";

              $sql = "SELECT 
                        JR_ID,
                        JR_Number,
                        Job_Description,
                        Current_Status,
                        JR_Title,
                        WorkType_ID
                    FROM [jr].[dbo].[JR_Document] 
                    where Current_Status = 5
                    ORDER BY JR_ID DESC";

            $stmt = $conn->prepare($sql);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            $stmt->execute(['id' => $id]);
            $result = $stmt->fetch(PDO::FETCH_ASSOC);

            header("Content-Type: application/json; charset=UTF-8");
            if ($result) {
                echo json_encode($result);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Not found"));
            }
        } catch (PDOException $e) {
            error_log("getAuctionById error: " . $e->getMessage());
            http_response_code(500);
            echo json_encode(array("error" => "An internal error occurred."));
        }
    }

    // --- 3. ฟังก์ชันดึงงานที่จบแล้ว ---
    public function getCompletedJobDetail($id)
    {
        global $conn;

        try {

            $sql = "SELECT 
                        b.Bidding_ID, 
                        b.Job_ID, 
                        b.Final_Price,
                        b.Reason,
                        b.Winner_ID,
                        b.Start_Date,
                        b.End_Date,
                        c.Name AS winnerName,
                        c.Email AS winnerEmail,
                        ISNULL(jr.JR_Title, '-') AS materials
                    FROM [ebidding].[dbo].[Bidding] AS b
                    LEFT JOIN [ebidding].[dbo].[Contractor] AS c ON b.Winner_ID = c.Contractor_ID
                    LEFT JOIN [jr].[dbo].[JR_Document] AS jr ON CAST(b.Job_ID AS NVARCHAR(100)) = CAST(jr.JR_Number AS NVARCHAR(100)) COLLATE DATABASE_DEFAULT
                    WHERE b.Bidding_ID = :id AND b.Status_ID = 4";

            $stmt = $conn->prepare($sql);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);

            header("Content-Type: application/json; charset=UTF-8");

            if ($result) {
                echo json_encode([
                    "jobId" => $result['Bidding_ID'],
                    "jobName" => $result['Job_ID'],
                    "materials" => $result['materials'],
                    "finalPrice" => $result['Final_Price'],
                    "reason" => $result['Reason'],
                    "startDate" => $result['Start_Date'],
                    "endDate" => $result['End_Date'],
                    "currency" => "THB",
                    "status" => "Completed",
                    "winner" => [
                        "name" => $result['winnerName'] ?? "ไม่ระบุ",
                        "email" => $result['winnerEmail'] ?? "-"
                    ],
                ]);
            } else {
                http_response_code(404);
                echo json_encode(["message" => "Job not found or not completed"]);
            }
        } catch (PDOException $e) {
            error_log("getCompletedJobDetail error: " . $e->getMessage());
            http_response_code(500);
            echo json_encode(array("error" => "An internal error occurred."));
        }
    }
}
