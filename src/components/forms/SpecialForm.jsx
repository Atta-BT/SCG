import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { vendorList } from '../../data/vendorData';
import { standardReasons } from '../../data/reasonWork';
import { appendFilesToFormData } from '../services/formHelpers'; 

import ReviewSummaryLayout from '../layouts/ReviewSummaryLayout';
import DateSettingSection from './DateSettingSection';
import ActionSubmitButton from '../common/ActionSubmitButton';
import FormCard from '../common/FormCard';
import EditableSelect from '../inputs/EditableSelect';

import SingleVendorSelector from './SingleVendorSelector';

const SpecialForm = ({ data, isReviewMode, setIsReviewMode, attachedFiles }) => {
    const navigate = useNavigate();
    
    // --- State ---
    const [selectedVendorId, setSelectedVendorId] = useState('');
    const [reason, setReason] = useState('');
    const [endDate, setEndDate] = useState(null);
    const [isNewVendor, setIsNewVendor] = useState(false);
    const [newVendorName, setNewVendorName] = useState('');
    const [isSending, setIsSending] = useState(false);

    // --- Logic: Fixed Vendor ---
    const fixedVendorId = data.fixedVendorId;
    const isVendorFixed = !!fixedVendorId;

    useEffect(() => {
        if (isVendorFixed) {
            setSelectedVendorId(fixedVendorId.toString());
            setIsNewVendor(false);
        }
    }, [fixedVendorId, isVendorFixed]);

    // --- Logic: Validation & Name Helper ---
    const getFinalVendorName = () => {
         if (isNewVendor) return newVendorName;
         const vendor = vendorList.find(v => v.id.toString() === selectedVendorId);
         return vendor ? vendor.name : '';
    };
    const finalVendorName = getFinalVendorName();

    const isVendorFilled = isNewVendor ? newVendorName.trim().length > 0 : selectedVendorId !== '';
    // เงื่อนไขปุ่มปลดล็อค: ต้องเลือกผู้รับเหมา + ใส่เหตุผล + เลือกวันที่
    const isFormValid = isVendorFilled && reason.trim() !== '' && endDate;

    // --- Handlers ---
    const handleReview = () => {
        // ✅ ใส่ Logic การเปลี่ยนหน้าตรงนี้ (ห้ามปล่อยว่าง)
        if (isFormValid) {
            setIsReviewMode(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            alert('กรุณากรอกข้อมูลให้ครบถ้วน (ผู้รับเหมา, เหตุผล, วันที่)');
        }
    };

    const handleFinalConfirm = async () => {
        const vendor = vendorList.find(v => v.id.toString() === selectedVendorId);
        const vendorEmail = vendor?.email || 'test@example.com'; 
        setIsSending(true);

        try {
            const formData = new FormData();
            formData.append('vendor_name', finalVendorName);
            formData.append('vendor_email', vendorEmail);
            formData.append('reason', reason);

            // ✅ ใช้ Helper Function จัดการไฟล์แนบ (ทั้งไฟล์จริงและ URL)
            appendFilesToFormData(formData, attachedFiles);

            // ยิง API
            const response = await fetch('http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/services/send_email.php', {
                method: 'POST',
                body: formData,
            });

            const result = await response.json();

            if (result.status === 'success') {
                alert(`✅ ส่ง Email สำเร็จ!\nถึง: ${finalVendorName}`);
                localStorage.setItem(`job_status_${data.id}`, 'รออนุมัติ');
                navigate('/');
            } else {
                throw new Error(result.message || 'ส่งไม่สำเร็จ');
            }

        } catch (error) {
            console.error('Error sending email:', error);
            alert(`❌ เกิดข้อผิดพลาด: ${error.message}`);
        } finally {
            setIsSending(false);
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
                confirmText={isSending ? "กำลังส่งข้อมูล..." : "ยืนยันและส่ง Email"}
                isSending={isSending}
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
            <DateSettingSection endDate={endDate} setEndDate={setEndDate} />

            <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-bold text-slate-800">วิธีเสนอราคาพิเศษ</h2>
                <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full border border-red-200">งานเร่งด่วน</span>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <p className="text-red-800 text-sm leading-relaxed"><span className="font-bold">เงื่อนไข:</span> เลือกผู้รับเหมาได้ 1 ราย และต้องระบุเหตุผล</p>
            </div>

            <FormCard title="การเลือกผู้รับเหมา" className="border-red-100">
                <div className="space-y-5">
                    {/* ✅ เรียกใช้ Component ย่อย */}
                    <SingleVendorSelector 
                        selectedVendorId={selectedVendorId}
                        setSelectedVendorId={setSelectedVendorId}
                        isNewVendor={isNewVendor}
                        setIsNewVendor={setIsNewVendor}
                        newVendorName={newVendorName}
                        setNewVendorName={setNewVendorName}
                        isVendorFixed={isVendorFixed}
                    />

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