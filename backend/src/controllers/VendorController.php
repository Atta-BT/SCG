<?php
// ไฟล์: backend/src/controllers/VendorController.php)
require_once __DIR__ . '/../../services/db.php';

class VendorController
{
    public function getActiveVendorsByCategory($category)
    {
        global $conn;

        try {
            $sql = "SELECT 
                        c.Contractor_ID, 
                        c.Name,
                        c.Email,
                        jt.JobType_Code,
                        jt.JobType_Name 
                    FROM [ebidding].[dbo].[Contractor] c
                    INNER JOIN [ebidding].[dbo].[Contractor_JobType] AS j 
                        ON c.Contractor_ID = j.Contractor_ID
                    INNER JOIN [ebidding].[dbo].[JobType] AS jt
                        ON j.JobType_ID = jt.JobType_ID
                    WHERE c.is_Active = 1
                    ORDER BY c.Contractor_ID ASC";
                    
            $stmt = $conn->prepare($sql);
            $stmt->execute();
            $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

            header("Content-Type: application/json; charset=UTF-8");
            echo json_encode($result);

        } catch (PDOException $e) {
            error_log("getActiveVendorsByCategory error: " . $e->getMessage());
            http_response_code(500);
            echo json_encode(array("error" => "An internal error occurred."));
        }
    }
}