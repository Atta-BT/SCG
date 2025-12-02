// src/data/documentData.js

// ไฟล์ PDF มาตรฐานที่ใช้ร่วมกัน (เหมือนเดิม)
const commonFiles = [
    { id: 1, name: "TOR_Specification.pdf", size: "2.4 MB", date: "25/11/2025", url: "https://pdfobject.com/pdf/sample.pdf" },
    { id: 2, name: "Standard_BOQ_Form.xlsx", size: "1.1 MB", date: "25/11/2025", url: "" },
    { id: 3, name: "Site_Map_Reference.jpg", size: "5.8 MB", date: "24/11/2025", url: "https://via.placeholder.com/800x600.png?text=Site+Map" },
    { id: 4, name: "Safety_Requirement_2025.pdf", size: "0.5 MB", date: "20/11/2025", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" },
];

export const documentSets = {
    // ID 1: งานปกติ
    1: {
        // เปลี่ยนจาก Array [] เป็น Object {} ที่มี url
        materials: { 
            name: "Materials_List_Full_v1.pdf", 
            url: "https://pdfobject.com/pdf/sample.pdf" // <--- ใส่ลิงก์ไฟล์ PDF จริงที่นี่
        },
        labor: { 
            name: "Labor_Cost_Approved.pdf", 
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" 
        },
        files: commonFiles
    },

    // ID 2: เร่งด่วน SD
    2: {
        materials: { 
            name: "Urgent_Spare_Parts.pdf", 
            url: "https://pdfobject.com/pdf/sample.pdf" 
        },
        labor: { 
            name: "Technician_Labor_Rate.pdf", 
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" 
        },
        files: commonFiles
    },

    // ... ทำแบบเดียวกันกับ ID 3 และ 4 ครับ ...
    3: {
        materials: { name: "Motor_3Phase_Spec.pdf", url: "https://pdfobject.com/pdf/sample.pdf" },
        labor: { name: "Installation_Fee.pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" },
        files: commonFiles
    },
    4: {
        materials: { name: "AirCond_Material.pdf", url: "https://pdfobject.com/pdf/sample.pdf" },
        labor: { name: "AC_Labor_Cost.pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" },
        files: commonFiles
    }
};