import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { vendorList } from '../../data/vendorData';
import ReviewSummaryLayout from '../layouts/ReviewSummaryLayout';

// Import Components ใหม่
import DateSettingSection from './DateSettingSection';
import ActionSubmitButton from '../common/ActionSubmitButton';
import FormCard from '../common/FormCard';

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
        const ids = filteredVendorList.map(v => v.id);
        setSelectedVendors(ids);
        setExclusionReasons({});
    }, [filteredVendorList]);

    // --- Logic: Toggle & Handlers ---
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
        if (selectedVendors.length > 0 && endDate) {
            setIsReviewMode(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // --- จุดแก้ไขสำคัญ: เพิ่มข้อมูล method และ reason ---
    const handleFinalConfirm = async () => {
        const selectedDetails = vendorList.filter(v => selectedVendors.includes(v.id));
        
        setIsSending(true);

        try {
            const emailPromises = selectedDetails.map(async (vendor) => {
                const formData = new FormData();
                formData.append('project_id', data.id || '');
                formData.append('category', currentJobCategory);
                formData.append('status', 'รอ'); 
                
                // ✅ เพิ่ม: ระบุว่าเป็นวิธีปกติ
                formData.append('method', 'normal');
                // ✅ เพิ่ม: ใส่ข้อความแทนค่าว่าง เพื่อไม่ให้ในเมลขึ้นเป็น "-"
                formData.append('reason', 'เชิญผู้ขายตามทะเบียน (วิธีปกติ)');

                // ข้อมูลรายตัว
                formData.append('vendor_name', vendor.name);
                const emailToSend = vendor.email || 'test@example.com'; 
                formData.append('vendor_email', emailToSend); 
                
                formData.append('selected_vendors', JSON.stringify(selectedDetails)); 
                formData.append('exclusion_reasons', JSON.stringify(exclusionReasons));

                if (attachedFiles && attachedFiles.length > 0) {
                    attachedFiles.forEach((file) => {
                        if (file.fileObject) {
                            formData.append('files[]', file.fileObject);
                        }
                    });
                }

                const response = await fetch('http://localhost/api/send_email.php', {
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
            alert(`❌ เกิดข้อผิดพลาด: ${error.message}`);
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
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3 border-b border-gray-100 pb-4">
                    <h3 className="font-bold text-slate-700 whitespace-nowrap flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                        วิชาชีพ: <span className="text-blue-600 text-lg">{currentJobCategory}</span>
                    </h3>
                    <button onClick={handleSelectAllToggle} className="text-sm text-blue-600 hover:text-blue-800 underline">
                        {selectedVendors.length === filteredVendorList.length ? 'ยกเลิกทั้งหมด' : 'เลือกทั้งหมด'}
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {filteredVendorList.length === 0 ? (
                        <div className="text-center py-8 text-gray-400">ไม่พบรายชื่อในหมวดหมู่นี้</div>
                    ) : (
                        filteredVendorList.map((vendor) => {
                            const isSelected = selectedVendors.includes(vendor.id);
                            return (
                                <div key={vendor.id} className={`transition-all duration-300 ${isSelected ? '' : 'opacity-100'}`}>
                                    <div
                                        onClick={() => handleToggleVendor(vendor.id)}
                                        className={`relative flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all
                                            ${isSelected ? 'border-blue-500 bg-blue-50' : 'border-red-300 bg-red-50'}`}
                                    >
                                        <div className="flex items-center gap-4 overflow-hidden">
                                            <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors shrink-0 ${isSelected ? 'bg-blue-500 border-blue-500' : 'border-gray-400 bg-white'}`}>
                                                {isSelected && <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
                                            </div>
                                            <div className={`font-bold text-lg ${isSelected ? 'text-blue-700' : 'text-slate-700'}`}>{vendor.name}</div>
                                        </div>
                                        <div className="text-right shrink-0">
                                            {isSelected ? (
                                                <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded">เลือกแล้ว</span>
                                            ) : (
                                                <span className="text-xs font-bold text-red-500 bg-red-100 px-2 py-1 rounded">ไม่เลือก</span>
                                            )}
                                        </div>
                                    </div>
                                    {!isSelected && (
                                        <div className="mt-2 ml-4 mr-1 animate-fade-in-down">
                                            <label className="text-xs font-bold text-red-500 mb-1 block">ระบุเหตุผลที่ไม่เชิญรายนี้: <span className="text-red-600">*</span></label>
                                            <input 
                                                type="text" 
                                                value={exclusionReasons[vendor.id] || ''}
                                                onChange={(e) => setExclusionReasons(prev => ({ ...prev, [vendor.id]: e.target.value }))}
                                                placeholder="เช่น งานเต็มมือ, ประวัติล่าช้า..."
                                                className="w-full border-red-300 rounded-md text-sm p-2 focus:ring-red-500 focus:border-red-500 shadow-sm"
                                            />
                                        </div>
                                    )}
                                </div>
                            );
                        })
                    )}
                </div>
            </FormCard>

            {/* 3. Action Button */}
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