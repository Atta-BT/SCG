import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { standardReasons} from '../../data/reasonWork';
import { appendFilesToFormData } from '../services/formHelpers'; 
import ReviewSummaryLayout from '../layouts/ReviewSummaryLayout';
import DateSettingSection from './DateSettingSection';
import ActionSubmitButton from '../common/ActionSubmitButton';
import FormCard from '../common/FormCard';
import EditableSelect from '../inputs/EditableSelect';

const SpecialForm = ({ data, isReviewMode, setIsReviewMode, attachedFiles }) => {
    const navigate = useNavigate();
    
    // --- State ---
    const [fetchedVendors, setFetchedVendors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    
    // State สำหรับการเลือก
    const [activeJobType, setActiveJobType] = useState(''); 
    const [selectedVendorId, setSelectedVendorId] = useState('');
    
    const [reason, setReason] = useState('');
    const [endDate, setEndDate] = useState(null);
    const [isNewVendor, setIsNewVendor] = useState(false);
    const [newVendorName, setNewVendorName] = useState('');
    const [isSending, setIsSending] = useState(false);

    // --- 1. Fetch Data (เหมือน NormalForm) ---
    useEffect(() => {
        const fetchVendorData = async () => {
            setIsLoading(true);
            try {
                // เรียก API ดึงข้อมูลทั้งหมด
                const apiUrl = `http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/src/routes/api.php?action=get_vendors`;
                
                const response = await fetch(apiUrl);
                if (!response.ok) throw new Error('Connect failed');

                const result = await response.json();

                // Map ข้อมูล
                const mappedData = result.map(item => ({
                    id: parseInt(item.Contractor_ID),
                    name: item.Name,
                    email: item.Email,
                    isActive: true,
                    jobTypeCode: item.JobType_Code || 'N/A', 
                    jobTypeName: item.JobType_Name || 'ไม่ระบุ',
                    jobTypeId: parseInt(item.JobType_ID) || 999
                }));

                setFetchedVendors(mappedData);

            } catch (error) {
                console.error("Error fetching vendors:", error);
                alert("ไม่สามารถดึงข้อมูลผู้รับเหมาได้: " + error.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchVendorData();
    }, []);

    // --- 2. Logic จัดกลุ่มข้อมูล (เหมือน NormalForm) ---
    const groupedVendors = useMemo(() => {
        const groups = {};
        fetchedVendors.forEach(vendor => {
            const code = vendor.jobTypeCode;
            if (!groups[code]) {
                groups[code] = {
                    title: code,
                    typeName: vendor.jobTypeName,
                    sortId: vendor.jobTypeId,
                    vendors: []
                };
            }
            groups[code].vendors.push(vendor);
        });
        return Object.values(groups).sort((a, b) => a.sortId - b.sortId);
    }, [fetchedVendors]);

    const fixedVendorId = data.fixedVendorId;
    const isVendorFixed = !!fixedVendorId;

    useEffect(() => {
        if (isVendorFixed && fetchedVendors.length > 0) {
            setSelectedVendorId(fixedVendorId.toString());
            setIsNewVendor(false);
            
            // Auto Select JobType ให้ตรงกับ Vendor ที่ถูก Fix มา
            const targetVendor = fetchedVendors.find(v => v.id === parseInt(fixedVendorId));
            if (targetVendor) {
                setActiveJobType(targetVendor.jobTypeCode);
            }
        }
    }, [fixedVendorId, isVendorFixed, fetchedVendors]);


    // --- Helper Variables ---
    // หา Vendor Object ปัจจุบัน
    const currentVendorObj = fetchedVendors.find(v => v.id.toString() === selectedVendorId);

    // ชื่อผู้รับเหมาที่จะส่ง (ถ้าติ๊กใหม่ ใช้ชื่อที่พิมพ์ ถ้าไม่ติ๊ก ใช้ชื่อจาก DB)
    const finalVendorName = isNewVendor ? newVendorName : (currentVendorObj?.name || '');
    
    // Check Form Valid
    const isVendorFilled = isNewVendor ? newVendorName.trim().length > 0 : selectedVendorId !== '';
    const isFormValid = isVendorFilled && reason.trim() !== '' && endDate;

    // หา list ผู้รับเหมาตาม JobType ที่เลือกอยู่
    const currentGroupVendors = groupedVendors.find(g => g.title === activeJobType)?.vendors || [];


    // --- Handlers ---
    const handleReview = () => {
        if (isFormValid) {
            setIsReviewMode(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            alert('กรุณากรอกข้อมูลให้ครบถ้วน (ผู้รับเหมา, เหตุผล, วันที่)');
        }
    };

    const handleFinalConfirm = async () => {
        const vendorEmail = isNewVendor ? 'test@example.com' : (currentVendorObj?.email || 'test@example.com');
        setIsSending(true);

        try {
            const formData = new FormData();
            formData.append('project_id', data.id || '');
            // ส่ง category ไปด้วย ถ้าเลือกจาก DB ใช้ตามกลุ่ม ถ้าพิมพ์เองใช้อื่นๆ
            formData.append('category', isNewVendor ? 'Other' : (currentVendorObj?.jobTypeName || 'Special'));
            formData.append('status', 'รอ');
            formData.append('method', 'special');
            formData.append('reason', reason); // เหตุผลวิธีพิเศษ
            formData.append('vendor_name', finalVendorName);
            formData.append('vendor_email', vendorEmail);

            appendFilesToFormData(formData, attachedFiles);

            const response = await fetch('http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/services/send_email.php', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error(`เซิร์ฟเวอร์ตอบกลับผิดพลาด (HTTP ${response.status})`);
            }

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
                            {isNewVendor ? (
                                <span className="text-xs text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200">ระบุเอง</span>
                            ) : (
                                <span className="text-xs text-gray-500">{currentVendorObj?.jobTypeName} ({currentVendorObj?.jobTypeCode})</span>
                            )}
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
                <h2 className="text-xl font-bold text-white">วิธีเสนอราคาพิเศษ</h2>
                <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full border border-red-200">งานเร่งด่วน</span>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <p className="text-red-800 text-sm leading-relaxed"><span className="font-bold">เงื่อนไข:</span> เลือกผู้รับเหมาได้ 1 ราย และต้องระบุเหตุผล</p>
            </div>

             <FormCard>
                {isLoading ? (
                    <div className="text-center py-6 text-gray-500">Loading Vendors</div>
                ) : (
                    <div className="space-y-5">
                        
                        {/* --- 1. ส่วนเลือกผู้รับเหมา (JobType -> Vendor) --- */}
                        {!isNewVendor && !isVendorFixed && (
                            <div className="space-y-4 p-4 bg-gray-50 rounded-lg border">
                                {/* เลือกประเภทงาน */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">1. ประเภทงาน</label>
                                    <select
                                        value={activeJobType}
                                        onChange={(e) => {
                                            setActiveJobType(e.target.value);
                                            setSelectedVendorId('');
                                        }}
                                        className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm p-2"
                                    >
                                        <option value="" disabled>-- กรุณาเลือกประเภทงาน --</option>
                                        {groupedVendors.map(g => (
                                            <option key={g.title} value={g.title}>{g.title} - {g.typeName}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* เลือกผู้รับเหมา */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">2. ผู้รับเหมาในหมวดนี้</label>
                                    <select
                                        value={selectedVendorId}
                                        onChange={(e) => setSelectedVendorId(e.target.value)}
                                        disabled={!activeJobType}
                                        className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm p-2 disabled:bg-gray-100"
                                    >
                                        <option value="">-- กรุณาเลือกผู้รับเหมา --</option>
                                        {currentGroupVendors.map(v => (
                                            <option key={v.id} value={v.id}>{v.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}

                        {/* --- กรณีถูก Fix Vendor มาแล้ว --- */}
                        {isVendorFixed && (
                             <div className="p-3 bg-blue-50 border border-blue-100 rounded text-blue-800 text-sm">
                                ล็อคผู้รับเหมา: <strong>{currentVendorObj?.name || 'Unknown'}</strong>
                             </div>
                        )}

                        {/* --- Checkbox ระบุเอง --- */}
                        {!isVendorFixed && (
                            <div className="flex items-center mt-2">
                                <input
                                    id="isNewVendor"
                                    type="checkbox"
                                    checked={isNewVendor}
                                    onChange={(e) => {
                                        setIsNewVendor(e.target.checked);
                                        if (e.target.checked) setSelectedVendorId('');
                                    }}
                                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                                />
                                <label htmlFor="isNewVendor" className="ml-2 block text-sm text-white">
                                    ระบุผู้รับเหมาเอง (ไม่มีในรายชื่อ / นอกเหนือทะเบียน)
                                </label>
                            </div>
                        )}

                        {/* Input ระบุเอง */}
                        {isNewVendor && (
                            <div className="animate-fadeIn">
                                <label className="block text-sm font-medium text-white mb-1">ระบุชื่อผู้รับเหมา</label>
                                <input
                                    type="text"
                                    value={newVendorName}
                                    onChange={(e) => setNewVendorName(e.target.value)}
                                    placeholder="พิมพ์ชื่อบริษัท"
                                    className="block w-full px-4 py-3 bg-slate-600 text-white border-transparent rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 placeholder:text-slate-300 shadow-sm outline-none transition-all"
                                />
                            </div>
                        )}

                        <hr className="border-gray-100" />
                        <EditableSelect
                            label="เหตุผลในการเลือกผู้รับเหมาด้วยวิธีพิเศษ"
                            required={true}
                            value={reason}
                            onChange={setReason}
                            options={standardReasons}
                            placeholder="เลือกเหตุผล หรือ พิมพ์ระบุเอง"
                        />
                    </div>
                )}
            </FormCard>

            <ActionSubmitButton 
                onClick={handleReview}
                disabled={!isFormValid || isLoading}
                color="red"
                label="ตรวจสอบข้อมูล"
            />
        </div>
    );
};

export default SpecialForm;