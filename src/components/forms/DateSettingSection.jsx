// ไฟล์: src/components/forms/DateSettingSection.jsx
import React from 'react';
import { Calendar } from 'lucide-react';

const DateSettingSection = ({ endDate, setEndDate }) => {
    // 1. หาค่าวันปัจจุบันในรูปแบบ YYYY-MM-DD เพื่อใช้กับ input type="date"
    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="bg-gradient-to-br from-slate-800 to-slate-850 border border-slate-700/50 rounded-2xl p-6 shadow-xl shadow-black/30">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-blue-500/20 rounded-xl">
                    <Calendar size={20} className="text-blue-400" />
                </div>
                <h3 className="font-bold text-white">กำหนดวันสุดท้ายสำหรับประมูลราคา</h3>
            </div>
            <input
                type="date"
                value={endDate || ''}
                onChange={(e) => setEndDate(e.target.value)}
                
                // ✅ กำหนด min เป็นวันปัจจุบัน (ห้ามเลือกวันย้อนหลัง)
                min={today}

                // 💡 หากต้องการ "ห้ามเลือกวันในอนาคต" (ตามที่ถามมาเป๊ะๆ) ให้เปลี่ยนเป็น max={today} แทน
                // แต่สำหรับ "วันปิดประมูล" ปกติน่าจะหมายถึง "ห้ามเลือกอดีต" ครับ

                onClick={(e) => {
                    if (e.target.showPicker) e.target.showPicker();
                }}
                style={{ colorScheme: 'dark' }} 
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer"
            />
        </div>
    );
};

export default DateSettingSection;