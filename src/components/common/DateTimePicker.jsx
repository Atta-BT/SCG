import React from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { th } from 'date-fns/locale';

const DateTimePicker = ({ label, value, onChange, minDate }) => {
    
    // แปลงค่า Value กลับเป็น Date Object
    const selectedDate = value ? new Date(value) : null;

    // ฟังก์ชันเมื่อเปลี่ยนวันที่ (แต่คงเวลาเดิมไว้)
    const handleDateChange = (date) => {
        if (!date) {
            onChange(null);
            return;
        }
        // ถ้ามีค่าเดิมอยู่แล้ว ให้เอาเวลาเดิมมาใส่
        const newDate = new Date(date);
        if (selectedDate) {
            newDate.setHours(selectedDate.getHours());
            newDate.setMinutes(selectedDate.getMinutes());
        }
        onChange(newDate);
    };

    // ฟังก์ชันเมื่อเปลี่ยนเวลา (เอาไปผสมกับวันที่)
    const handleTimeChange = (e) => {
        const timeStr = e.target.value; // ได้ค่าเป็น "14:30"
        if (!timeStr) return;

        const [hours, minutes] = timeStr.split(':').map(Number);
        
        // ถ้ายังไม่ได้เลือกวัน ให้ใช้วันปัจจุบัน
        const newDate = selectedDate ? new Date(selectedDate) : new Date();
        newDate.setHours(hours);
        newDate.setMinutes(minutes);
        onChange(newDate);
    };

    // ดึงค่าเวลาออกมาแสดงใน input time (Format: HH:mm)
    const timeValue = selectedDate 
        ? `${String(selectedDate.getHours()).padStart(2, '0')}:${String(selectedDate.getMinutes()).padStart(2, '0')}`
        : '';

    return (
        <div className="flex flex-col gap-2 w-full">
            {label && (
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {label} <span className="text-red-500">*</span>
                </label>
            )}

            <div className="flex gap-2">
                {/* 1. ช่องเลือกวันที่ */}
                <div className="flex-1">
                    <DatePicker
                        selected={selectedDate}
                        onChange={handleDateChange}
                        locale={th}
                        dateFormat="d MMMM yyyy" // แสดงแค่วันที่
                        minDate={minDate ? new Date(minDate) : null}
                        placeholderText="เลือกวันที่"
                        className="w-full p-2.5 border border-gray-300 rounded-lg text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                        wrapperClassName="w-full"
                    />
                </div>

                {/* 2. ช่องเลือกเวลา (Native Browser) */}
                <div className="w-32">
                    <input
                        type="time"
                        value={timeValue}
                        onChange={handleTimeChange}
                        className="w-full p-2.5 border border-gray-300 rounded-lg text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                    />
                </div>
            </div>
            
            <p className="text-xs text-gray-400">
                *กรุณากำหนดวันและเวลาสิ้นสุด
            </p>
        </div>
    );
};

export default DateTimePicker;