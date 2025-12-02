export const jobData = [
  // ID 1: วิธีปกติ (Normal)
  {
    id: 1,
    jrNumber: 'MRO-NORMAL-001',
    medianPrice: 150000.00,
    method: 'normal',       
    urgentType: null,
    materials: ['Standard Part A', 'Service B'],
    category: 'งานซ่อมบำรุง', // สำหรับ Auto-select ใน NormalForm
    fixedVendorId: null       // ไม่ได้ระบุเจ้า
  },

  // ✨ ID 2: วิธีเร่งด่วน (ระบุเจ้ามาแล้ว - Fixed)
  // จะทำให้ SpecialForm ล็อคชื่อผู้รับเหมาไว้ แก้ไขไม่ได้
  {
    id: 2,
    jrNumber: 'MRO-URGENT-SD',
    medianPrice: 85000.00,
    method: 'urgent',       
    urgentType: 'SD',       
    materials: ['Shut Down Part'],
    category: 'งานระบบ/วิศวกรรม',
    fixedVendorId: 103 // ✨ ระบุ ID 103 (บจก. เอ็นจิเนียริ่ง โซลูชั่น) มาเลย
  },

  // ✨ ID 3: วิธีเร่งด่วน (เลือกเอง - Manual)
  // จะทำให้ SpecialForm เปิดให้เลือกผู้รับเหมาเองได้ 1 ราย
  {
    id: 3,
    jrNumber: 'MRO-URGENT-BD',
    medianPrice: 190000.00,
    method: 'urgent',       
    urgentType: 'BD',       
    materials: ['Break Down Part'],
    category: 'งานไฟฟ้า',
    fixedVendorId: null // ✨ เป็น Null แปลว่าให้ User เลือกเองในหน้า Form
  },

  // ID 4: วิธีเร่งด่วน (เลือกเอง)
  {
    id: 4,
    jrNumber: 'MRO-URGENT-HIGH',
    medianPrice: 250000.00,
    method: 'urgent',       
    urgentType: '>200,000', 
    materials: ['High Value Asset', 'Installation'],
    category: 'งานก่อสร้าง',
    fixedVendorId: null
  },

  // ID 5: วิธีปกติ (Normal)
  {
    id: 5,
    jrNumber: 'MRO-NORMAL-002',
    medianPrice: 450000.00,
    method: 'normal',       
    urgentType: null,
    materials: ['Built-in Furniture set', 'Paint Coating'],
    category: 'งานตกแต่งภายใน',
    fixedVendorId: null
  }
];