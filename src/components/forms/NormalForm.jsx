import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { vendorList } from '../../data/vendorData';
import { appendFilesToFormData } from '../services/formHelpers';

import ReviewSummaryLayout from '../layouts/ReviewSummaryLayout';
import DateSettingSection from './DateSettingSection';
import ActionSubmitButton from '../common/ActionSubmitButton';
import FormCard from '../common/FormCard';

import MultiVendorSelector from './MultiVendorSelector';

const NormalForm = ({ data, isReviewMode, setIsReviewMode, attachedFiles }) => {
    const navigate = useNavigate();
    
    // --- State ---
    const [selectedVendors, setSelectedVendors] = useState([]);
    const [endDate, setEndDate] = useState(null);
    const [exclusionReasons, setExclusionReasons] = useState({});
    const [isSending, setIsSending] = useState(false); 

    const currentJobCategory = data.category || 'งานทั่วไป'; 

    // --- Effects & Memos ---
    const filteredVendorList = useMemo(() => {
        return vendorList.filter(v => v.category === currentJobCategory);
    }, [currentJobCategory]);

    useEffect(() => {
        // Auto select all valid vendors initially
        const ids = filteredVendorList.map(v => v.id);
        setSelectedVendors(ids);
        setExclusionReasons({});
    }, [filteredVendorList]);

    // --- Handlers (Toggle Logic) ---
    const handleToggleVendor = (vendorId) => {
        if (selectedVendors.includes(vendorId)) {
            setSelectedVendors(prev => prev.filter(id => id !== vendorId));
            setExclusionReasons(prev => ({ ...prev, [vendorId]: '' }));
        } else {
            setSelectedVendors(prev => [...prev, vendorId]);
            setExclusionReasons(prev => {
                const newReasons = { ...prev };
                delete newReasons[vendorId];
                return newReasons;
            });
        }
    };

    const handleSelectAllToggle = () => {
        const allIds = filteredVendorList.map(v => v.id);
        const isAllSelected = allIds.every(id => selectedVendors.includes(id));
        if (isAllSelected) {
            setSelectedVendors([]);
            const newReasons = {};
            allIds.forEach(id => { newReasons[id] = ''; });
            setExclusionReasons(newReasons);
        } else {
            setSelectedVendors(allIds);
            setExclusionReasons({});
        }
    };

    const handleReview = () => {
        const missingReasons = Object.entries(exclusionReasons).filter(([_, r]) => r.trim() === '');
        if (missingReasons.length > 0) {
            alert('กรุณาระบุเหตุผลสำหรับผู้รับเหมาที่ถูกตัดออกให้ครบถ้วน');
            return;
        }
        // ✅ Logic เปลี่ยนหน้า
        if (selectedVendors.length > 0 && endDate) {
            setIsReviewMode(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleFinalConfirm = async () => {
        const selectedDetails = vendorList.filter(v => selectedVendors.includes(v.id));
        setIsSending(true);

        try {
            const emailPromises = selectedDetails.map(async (vendor) => {
                const formData = new FormData();
                formData.append('project_id', data.id || '');
                formData.append('category', currentJobCategory);
                formData.append('status', 'รอ'); 
                formData.append('method', 'normal');
                formData.append('reason', 'เชิญผู้ขายตามทะเบียน (วิธีปกติ)');

                // ข้อมูลรายตัว
                formData.append('vendor_name', vendor.name);
                const emailToSend = vendor.email || 'test@example.com'; 
                formData.append('vendor_email', emailToSend); 
                
                // ข้อมูลสรุป (เผื่อ Backend ใช้)
                formData.append('selected_vendors', JSON.stringify(selectedDetails)); 
                formData.append('exclusion_reasons', JSON.stringify(exclusionReasons));

                // ✅ ใช้ Helper Function จัดการไฟล์แนบ (ทั้งไฟล์จริงและ URL)
                appendFilesToFormData(formData, attachedFiles);

                const response = await fetch('http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/services/send_email.php', {
                    method: 'POST',
                    body: formData,
                });

                const result = await response.json();
                if (result.status !== 'success') {
                    throw new Error(`ส่งหา ${vendor.name} ไม่สำเร็จ: ${result.message}`);
                }
                return result;
            });

            await Promise.all(emailPromises);

            localStorage.setItem(`job_status_${data.id}`, 'รออนุมัติ');
            alert(`✅ ส่งจดหมายเชิญเรียบร้อย!\n\nวิชาชีพ: ${currentJobCategory}\nจำนวน: ${selectedVendors.length} ราย`);
            navigate('/');

        } catch (error) {
            console.error('Error sending email:', error);
            alert(`❌ เกิดข้อผิดพลาดบางรายการ: ${error.message}`);
        } finally {
            setIsSending(false);
        }
    };

    // --- View: Review Mode ---
    if (isReviewMode) {
        const selectedDetails = vendorList.filter(v => selectedVendors.includes(v.id));
        return (
            <ReviewSummaryLayout
                title="ตรวจสอบรายชื่อก่อนส่ง (วิธีปกติ)"
                description={`ตรวจสอบรายชื่อผู้รับเหมา (${currentJobCategory})`}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
                endDate={endDate}
                files={attachedFiles}
                onBack={() => setIsReviewMode(false)}
                onConfirm={handleFinalConfirm}
                confirmText={isSending ? "กำลังส่งข้อมูล..." : "ยืนยันการส่งจดหมาย"}
                isSending={isSending}
                themeColor="blue"
            >
                <div className="space-y-4">
                    {/* ... (ส่วนแสดงผล Review ของ NormalForm เหมือนเดิม) ... */}
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold">{currentJobCategory}</span>
                    </div>
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-gray-500 font-medium">ผู้รับเหมาที่เชิญ:</span>
                            <span className="text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded text-sm">{selectedVendors.length} ราย</span>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-lg max-h-60 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                            {selectedDetails.map((vendor) => (
                                <div key={vendor.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                                    <span className="text-slate-700 text-sm">{vendor.name}</span>
                                    {!vendor.email && <span className="text-xs text-orange-500 bg-orange-100 px-1 rounded">No Email (ใช้ Default)</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                    {Object.keys(exclusionReasons).length > 0 && (
                        <div>
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-gray-500 font-medium">ผู้รับเหมาที่ถูกตัดออก:</span>
                                <span className="text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded text-sm">{Object.keys(exclusionReasons).length} ราย</span>
                            </div>
                            <div className="bg-red-50 border border-red-100 rounded-lg p-3 space-y-2">
                                {Object.entries(exclusionReasons).map(([id, reason]) => {
                                    const v = vendorList.find(item => item.id === parseInt(id));
                                    return (
                                        <div key={id} className="text-sm flex flex-col sm:flex-row gap-1 border-b border-red-100 last:border-0 pb-2 last:pb-0">
                                            <span className="font-bold text-red-700">- {v?.name}:</span>
                                            <span className="text-red-600 italic">"{reason}"</span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </ReviewSummaryLayout>
        );
    }

    // --- View: Form Mode ---
    return (
        <div className="space-y-6">
            <DateSettingSection endDate={endDate} setEndDate={setEndDate} />

            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-slate-800">วิธีประกวดราคา (Normal)</h2>
                    <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full border border-green-200">วิธีปกติ</span>
                </div>
                <div className="text-sm text-gray-500">เลือกแล้ว <span className="font-bold text-blue-600 text-lg">{selectedVendors.length}</span> ราย</div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <div className="text-blue-800 text-sm">
                    <p>ระบบเลือกผู้รับเหมาในวิชาชีพ <strong>"{currentJobCategory}"</strong> ให้โดยอัตโนมัติ</p>
                    <p className="mt-1 text-xs opacity-80">* หากต้องการนำรายชื่อใดออก กรุณาระบุเหตุผล</p>
                </div>
            </div>

            <FormCard>
                {/* ✅ เรียกใช้ Component ย่อย */}
                <MultiVendorSelector 
                    currentJobCategory={currentJobCategory}
                    filteredVendorList={filteredVendorList}
                    selectedVendors={selectedVendors}
                    exclusionReasons={exclusionReasons}
                    setExclusionReasons={setExclusionReasons}
                    handleToggleVendor={handleToggleVendor}
                    handleSelectAllToggle={handleSelectAllToggle}
                />
            </FormCard>

            <ActionSubmitButton 
                onClick={handleReview}
                disabled={selectedVendors.length === 0 || !endDate}
                color="blue"
                label="ตรวจสอบข้อมูล"
                subLabel={`${selectedVendors.length} ราย`}
            />
        </div>
    );
};

export default NormalForm;