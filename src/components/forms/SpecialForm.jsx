import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { vendorList } from '../../data/vendorData';
import { standardReasons } from '../../data/reasonWork';
import ReviewSummaryLayout from '../layouts/ReviewSummaryLayout';

// Import Components ใหม่ (เช็ค path ให้ถูกต้องตามโครงสร้างโปรเจคจริง)
import DateSettingSection from './DateSettingSection'; // ตัวอย่าง path
import ActionSubmitButton from '../common/ActionSubmitButton';
import FormCard from '../common/FormCard';
import EditableSelect from '../inputs/EditableSelect';

const SpecialForm = ({ data, isReviewMode, setIsReviewMode, attachedFiles }) => {

    // --- State ---
    const navigate = useNavigate();
    const [selectedVendorId, setSelectedVendorId] = useState('');
    const [reason, setReason] = useState('');
    const [endDate, setEndDate] = useState(null);
    const [isNewVendor, setIsNewVendor] = useState(false);
    const [newVendorName, setNewVendorName] = useState('');
    const [isSending, setIsSending] = useState(false); //  เพิ่มสถานะการส่ง

    // --- Logic: Fixed Vendor ---
    const fixedVendorId = data.fixedVendorId;
    const isVendorFixed = !!fixedVendorId;

    useEffect(() => {
        if (isVendorFixed) {
            setSelectedVendorId(fixedVendorId.toString());
            setIsNewVendor(false);
        }
    }, [fixedVendorId, isVendorFixed]);

    // --- Logic: Final Name ---
    const getFinalVendorName = () => {
        if (isNewVendor) return newVendorName;
        const vendor = vendorList.find(v => v.id.toString() === selectedVendorId);
        return vendor ? vendor.name : '';
    };
    const finalVendorName = getFinalVendorName();

    // --- Logic: Validation & Handlers ---
    const isVendorFilled = isNewVendor ? newVendorName.trim().length > 0 : selectedVendorId !== '';
    const isFormValid = isVendorFilled && reason.trim() !== '' && endDate;

    const handleReview = () => {
        if (isFormValid) {
            setIsReviewMode(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleFinalConfirm = async () => {

        // 1. ดึงข้อมูลผู้รับเหมา (สมมติว่าใน vendorList มี field email)
        const vendor = vendorList.find(v => v.id.toString() === selectedVendorId);
        const vendorEmail = vendor?.email || 'test@example.com'; // ใส่ email สมมติถ้าไม่มีจริง

        setIsSending(true); // เริ่มหมุน Loading

        try {
            // 2. เตรียมข้อมูลใส่ FormData
            const formData = new FormData();
            formData.append('vendor_name', finalVendorName);
            formData.append('vendor_email', vendorEmail);
            formData.append('reason', reason);

            // 3. วนลูปใส่ไฟล์แนบ
            if (attachedFiles && attachedFiles.length > 0) {
                attachedFiles.forEach((file) => {
                    // ⚠️ สำคัญ: ต้องส่ง fileObject (ที่เป็น Binary) ไม่ใช่ Object ที่เราสร้างหลอกๆ
                    if (file.fileObject) {
                        formData.append('files[]', file.fileObject);
                    }
                });
            }

            // 4. ยิง API ไปหา PHP Backend
            const response = await fetch('http://localhost/api/send_email.php', {
                method: 'POST',
                body: formData, // ไม่ต้อง set Content-Type header, browser จะทำเอง
            });

            const result = await response.json();

            if (result.status === 'success') {
                alert(`✅ ส่ง Email สำเร็จ!\nถึง: ${finalVendorName}`);
                localStorage.setItem(`job_status_${data.id}`, 'รออนุมัติ');

                navigate('/');
            }

        } catch (error) {
            console.error('Error sending email:', error);
            alert(`❌ เกิดข้อผิดพลาด: ${error.message}`);
        } finally {
            setIsSending(false); // หยุดหมุน
        }
    };

    // --- View: Review Mode ---
    if (isReviewMode) {
        return (
            <ReviewSummaryLayout
                title="ตรวจสอบข้อมูลก่อนส่ง (วิธีพิเศษ)"
                description="กรุณาตรวจสอบรายละเอียดผู้รับเหมาและเหตุผล"
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                endDate={endDate}
                files={attachedFiles}
                onBack={() => setIsReviewMode(false)}
                onConfirm={handleFinalConfirm}
                confirmText="ยืนยันและส่ง Email"
                themeColor="red"
            >
                <div className="space-y-4">
                    <div className="flex justify-between border-b border-gray-200 pb-3 items-start">
                        <span className="text-gray-500 font-medium mt-1">ผู้รับเหมา:</span>
                        <div className="text-right">
                            <span className="font-bold text-blue-700 text-lg block">{finalVendorName}</span>
                            {isNewVendor && <span className="text-xs text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200">ระบุเอง</span>}
                        </div>
                    </div>
                    <div>
                        <span className="text-gray-500 font-medium block mb-2">เหตุผลการเลือกวิธีพิเศษ:</span>
                        <div className="bg-white p-3 rounded border border-gray-200 text-slate-700 text-sm italic">"{reason}"</div>
                    </div>
                </div>
            </ReviewSummaryLayout>
        );
    }

    // --- View: Form Mode ---
    return (
        <div className="space-y-6">

            {/* 1. Date Section */}
            <DateSettingSection endDate={endDate} setEndDate={setEndDate} />

            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-bold text-slate-800">วิธีเสนอราคาพิเศษ</h2>
                <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full border border-red-200">งานเร่งด่วน</span>
            </div>

            {/* Warning */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <p className="text-red-800 text-sm leading-relaxed"><span className="font-bold">เงื่อนไข:</span> เลือกผู้รับเหมาได้ 1 ราย และต้องระบุเหตุผล</p>
            </div>

            {/* 2. Vendor Selection Card */}
            <FormCard
                className="border-red-100"
                title="การเลือกผู้รับเหมา"
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
            >
                <div className="space-y-5">
                    {/* Input เลือกผู้รับเหมา */}
                    <div>
                        <div className="flex justify-between items-end mb-1">
                            <label className="block text-sm font-medium text-slate-700">ผู้รับเหมา <span className="text-red-500">*</span></label>
                            {!isVendorFixed && (
                                <button type="button" onClick={() => { setIsNewVendor(!isNewVendor); setNewVendorName(''); setSelectedVendorId(''); }} className="text-xs text-blue-600 hover:underline cursor-pointer">
                                    {isNewVendor ? "กลับไปเลือกจากรายชื่อ" : "ระบุรายชื่ออื่น (ไม่มีในระบบ)"}
                                </button>
                            )}
                        </div>

                        {isVendorFixed ? (
                            <div className="relative">
                                <select disabled value={selectedVendorId} className="w-full border-gray-300 rounded-lg shadow-sm bg-gray-100 text-gray-500 p-2 border cursor-not-allowed">
                                    {vendorList.map((vendor) => <option key={vendor.id} value={vendor.id}>{vendor.name}</option>)}
                                </select>
                                <div className="absolute right-8 top-2 text-green-600 flex items-center gap-1 text-sm font-bold">ระบุแล้ว</div>
                            </div>
                        ) : isNewVendor ? (
                            <input type="text" value={newVendorName} onChange={(e) => setNewVendorName(e.target.value)} placeholder="พิมพ์ชื่อบริษัท..." className="w-full border-gray-300 rounded-lg shadow-sm focus:border-red-500 p-2 border" autoFocus />
                        ) : (
                            <select value={selectedVendorId} onChange={(e) => setSelectedVendorId(e.target.value)} className="w-full border-gray-300 rounded-lg shadow-sm focus:border-red-500 p-2 border">
                                <option value="">-- กรุณาเลือกผู้รับเหมา --</option>
                                {vendorList.map((vendor) => <option key={vendor.id} value={vendor.id}>{vendor.name}</option>)}
                            </select>
                        )}
                    </div>

                    {/* 3. Reason Input (Reusable Component) */}
                    <EditableSelect
                        label="เหตุผลในการเลือกผู้รับเหมาด้วยวิธีพิเศษ"
                        required={true}
                        value={reason}
                        onChange={setReason}
                        options={standardReasons}
                        placeholder="เลือกเหตุผล หรือ พิมพ์ระบุเอง..."
                    />
                </div>
            </FormCard>

            {/* 4. Action Button */}
            <ActionSubmitButton
                onClick={handleReview}
                disabled={!isFormValid}
                color="red"
                label="ตรวจสอบข้อมูล"
            />
        </div>
    );
};

export default SpecialForm;