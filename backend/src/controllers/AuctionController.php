<?php
// src/controllers/AuctionController.php

// เช็ค Path นี้ให้ดีว่าไฟล์ db.php อยู่ตรงนี้จริง
require_once __DIR__ . '/../../services/db.php';

class AuctionController
{

    // --- 1. ฟังก์ชันดึงทั้งหมด (สำหรับหน้า Home) ---
    public function getAllAuctions()
    {
        global $conn;

        try {
            $sql = "SELECT 
                        d.JR_Id,
                        d.JR_Number,
                        d.JR_Title,
                        d.WorkType_ID,
                        d.Current_Status, 
                        s.JR_Status_t AS StatusName  
                    FROM [jr].[dbo].[JR_Document] AS d
                    LEFT JOIN [jr].[dbo].[JR_Doc_Status] AS s  
                        ON d.Current_Status = s.Status_No
                        where d.Current_Status in (5) 
                    ORDER BY d.JR_Id DESC";

            $stmt = $conn->prepare($sql);
            $stmt->execute();
            $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

            header("Content-Type: application/json; charset=UTF-8");
            if (count($result) > 0) {
                http_response_code(200);
                echo json_encode($result);
            } else {
                echo json_encode([]);
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(array("error" => $e->getMessage()));
        }
    }

    // --- 2. ฟังก์ชันดึงรายตัวตาม ID (สำหรับหน้า Auction) ---
    public function getAuctionById($id)
    {
        global $conn;

        try {
            $sql = "SELECT 
                        d.JR_Id,
                        d.JR_Number,
                        d.JR_Title,
                        d.WorkType_ID,
                        d.Current_Status, 
                        s.JR_Status_t AS StatusName
                        -- d.materials,
                        -- d.median_price,
                        -- d.method,
                        -- d.urgent_type
                    FROM [jr].[dbo].[JR_Document] AS d
                    LEFT JOIN [jr].[dbo].[JR_Doc_Status] AS s  
                        ON d.Current_Status = s.Status_No 
                    WHERE d.JR_Id = :id"; 

            $stmt = $conn->prepare($sql);
            // ผูกตัวแปร :id เพื่อป้องกัน SQL Error
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            $stmt->execute();

            // ใช้ fetch เพราะต้องการแค่แถวเดียว
            $result = $stmt->fetch(PDO::FETCH_ASSOC);

            header("Content-Type: application/json; charset=UTF-8");

            if ($result) {
                http_response_code(200);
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
