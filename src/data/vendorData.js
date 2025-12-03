// src/data/vendorData.js

export const vendorList = [
    // --- เดิมที่มีอยู่ ---
    { id: 101, name: 'บริษัท ก่อสร้าง จำกัด', rating: 4.8, jobsCompleted: 15, category: 'งานก่อสร้าง', email: 'attaponbaza@gmail.com' },
    { id: 102, name: 'หจก. งานช่างสยาม', rating: 4.5, jobsCompleted: 8, category: 'งานทั่วไป', email: 'example@example.com'},
    { id: 103, name: 'บจก. เอ็นจิเนียริ่ง โซลูชั่น', rating: 5.0, jobsCompleted: 22, category: 'งานระบบ/วิศวกรรม' },
    { id: 104, name: 'ที.ที. เซอร์วิส', rating: 4.2, jobsCompleted: 5, category: 'งานซ่อมบำรุง', email: 'attaponbaza@gmail.com' },
    { id: 105, name: 'สมาคมช่างไฟอาชีพ', rating: 4.6, jobsCompleted: 12, category: 'งานไฟฟ้า' },
    { id: 106, name: 'North Tech Supply', rating: 3.9, jobsCompleted: 3, category: 'งานระบบ/วิศวกรรม' },
    { id: 107, name: 'บจก. สยาม คอนสตรัคชั่น กรุ๊ป', rating: 4.7, jobsCompleted: 35, category: 'งานก่อสร้าง' },
    { id: 108, name: 'หจก. พี.เค. เอ็นจิเนียริ่ง', rating: 4.3, jobsCompleted: 10, category: 'งานระบบ/วิศวกรรม' },
    { id: 109, name: 'ช่างหนึ่ง รับเหมาทั่วไป', rating: 4.0, jobsCompleted: 6, category: 'งานทั่วไป' },
    { id: 110, name: 'บริษัท ไทยรุ่งเรือง จำกัด', rating: 4.9, jobsCompleted: 52, category: 'งานก่อสร้าง' },
    { id: 111, name: 'เอส.เค. การไฟฟ้าและประปา', rating: 4.4, jobsCompleted: 19, category: 'งานไฟฟ้า' },
    { id: 112, name: 'บจก. โมเดิร์น โฮม ดีไซน์', rating: 4.1, jobsCompleted: 7, category: 'งานตกแต่งภายใน' },
    { id: 113, name: 'หจก. ทรัพย์ทวี ก่อสร้าง', rating: 3.8, jobsCompleted: 4, category: 'งานก่อสร้าง' },
    { id: 114, name: 'เจ.เจ. ซัพพลาย แอนด์ เซอร์วิส', rating: 4.6, jobsCompleted: 28, category: 'งานซ่อมบำรุง' },
    { id: 115, name: 'บริษัท อินเตอร์เทค โซลูชั่น 2024', rating: 4.8, jobsCompleted: 14, category: 'งานระบบ/วิศวกรรม' },
    { id: 116, name: 'ทีมงานช่างกล้า มืออาชีพ', rating: 4.2, jobsCompleted: 11, category: 'งานทั่วไป' },

    // --- เพิ่มเติมให้ครบหมวดละ 6 ราย ---

    // 1. เพิ่มหมวด "งานก่อสร้าง" (ขาด 2)
    { id: 117, name: 'บจก. สถาปัตย์และโครงสร้าง', rating: 4.5, jobsCompleted: 20, category: 'งานก่อสร้าง' },
    { id: 118, name: 'หจก. บิวดิ้ง พลัส', rating: 4.2, jobsCompleted: 9, category: 'งานก่อสร้าง' },

    // 2. เพิ่มหมวด "งานทั่วไป" (ขาด 3)
    { id: 119, name: 'ร้านสมชาย บริการ', rating: 4.1, jobsCompleted: 15, category: 'งานทั่วไป' },
    { id: 120, name: 'พี.เอส. เซอร์วิส', rating: 3.9, jobsCompleted: 5, category: 'งานทั่วไป', email: 'example2@example.com' },
    { id: 121, name: 'ช่างแมว รับเหมา', rating: 4.4, jobsCompleted: 18, category: 'งานทั่วไป' },

    // 3. เพิ่มหมวด "งานระบบ/วิศวกรรม" (ขาด 2)
    { id: 122, name: 'บจก. แอดวานซ์ ซิสเต็ม', rating: 4.9, jobsCompleted: 40, category: 'งานระบบ/วิศวกรรม' },
    { id: 123, name: 'เอ็ม.อี. เอ็นจิเนียริ่ง', rating: 4.6, jobsCompleted: 12, category: 'งานระบบ/วิศวกรรม' },

    // 4. เพิ่มหมวด "งานซ่อมบำรุง" (ขาด 4)
    { id: 124, name: 'หจก. ฟิกซ์ อิท ออล', rating: 4.3, jobsCompleted: 25, category: 'งานซ่อมบำรุง', email: '11wissarut@gmail.com' },
    { id: 125, name: 'เอส.พี. เมนเทนแนนซ์', rating: 4.0, jobsCompleted: 8, category: 'งานซ่อมบำรุง' },
    { id: 126, name: 'บจก. ดูแลอาคาร ครบวงจร', rating: 4.7, jobsCompleted: 30, category: 'งานซ่อมบำรุง' },
    { id: 127, name: 'ช่างซ่อมด่วน 24 ชม.', rating: 4.5, jobsCompleted: 50, category: 'งานซ่อมบำรุง' },

    // 5. เพิ่มหมวด "งานไฟฟ้า" (ขาด 4)
    { id: 128, name: 'ร้านไฟฟ้านครหลวง (เอกชน)', rating: 4.8, jobsCompleted: 60, category: 'งานไฟฟ้า' },
    { id: 129, name: 'บจก. พาวเวอร์ อีเล็คทริค', rating: 4.5, jobsCompleted: 22, category: 'งานไฟฟ้า' },
    { id: 130, name: 'ช่างไฟมือโปร', rating: 4.2, jobsCompleted: 10, category: 'งานไฟฟ้า' },
    { id: 131, name: 'เอ.บี. ไลท์ติ้ง แอนด์ ซาวด์', rating: 4.6, jobsCompleted: 15, category: 'งานไฟฟ้า' },

    // 6. เพิ่มหมวด "งานตกแต่งภายใน" (ขาด 5)
    { id: 132, name: 'อินทีเรีย ดีไซน์ สตูดิโอ', rating: 4.9, jobsCompleted: 45, category: 'งานตกแต่งภายใน' },
    { id: 133, name: 'หจก. ไม้งาม เฟอร์นิเจอร์', rating: 4.4, jobsCompleted: 20, category: 'งานตกแต่งภายใน' },
    { id: 134, name: 'บจก. สเปซ แพลนเนอร์', rating: 4.7, jobsCompleted: 18, category: 'งานตกแต่งภายใน' },
    { id: 135, name: 'เดคอร์ อาร์ท', rating: 4.3, jobsCompleted: 12, category: 'งานตกแต่งภายใน' },
    { id: 136, name: 'คราฟท์แมน อินทีเรีย', rating: 4.6, jobsCompleted: 25, category: 'งานตกแต่งภายใน' },
];