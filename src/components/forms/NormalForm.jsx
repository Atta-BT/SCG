import React, { useState, useMemo, useEffect } from 'react';
import { 
    CheckCircle, 
    Mail, 
    Users, 
    AlertCircle,
    ChevronDown,
    Filter,
    FileText,
    Shield
} from 'lucide-react';

// Import Components
import DateSettingSection from './DateSettingSection.jsx';
import ReviewSummaryLayout from '../layouts/ReviewSummaryLayout.jsx';
import ActionSubmitButton from '../common/ActionSubmitButton.jsx';
import { appendFilesToFormData } from '../services/formHelpers';

const NormalForm = ({ data = {}, isReviewMode, setIsReviewMode, attachedFiles = [] }) => {
    // --- State ---
    const [fetchedVendors, setFetchedVendors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedVendors, setSelectedVendors] = useState([]);
    const [endDate, setEndDate] = useState(null);
    const [exclusionReasons, setExclusionReasons] = useState({});
    const [isSending, setIsSending] = useState(false);
    
    // ตั้งค่าเริ่มต้น JobType เป็นค่าว่าง
    const [activeJobType, setActiveJobType] = useState('');

    const currentJobCategory = data?.category || 'งานทั่วไป';

    // --- 1. Fetch Data ---
    useEffect(() => {
        const fetchVendorData = async () => {
            setIsLoading(true);
            try {
                const apiUrl = `http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/src/routes/api.php?action=get_vendors`;
                
                const response = await fetch(apiUrl);
                if (!response.ok) throw new Error('Connect failed');

                const result = await response.json();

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

    // --- 2. Logic จัดกลุ่มข้อมูล ---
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

    // --- 3. Auto Select เมื่อเลือก Job Type ---
    useEffect(() => {
        if (activeJobType) {
            const group = groupedVendors.find(g => g.title === activeJobType);
            if (group) {
                const vendorIds = group.vendors.map(v => v.id);
                setSelectedVendors(prev => [...new Set([...prev, ...vendorIds])]);
                
                setExclusionReasons(prev => {
                    const newReasons = { ...prev };
                    vendorIds.forEach(id => delete newReasons[id]);
                    return newReasons;
                });
            }
        }
    }, [activeJobType, groupedVendors]);

    // --- Handlers ---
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

    const handleSelectAllInGroup = () => {
        const currentGroup = groupedVendors.find(g => g.title === activeJobType);
        if (!currentGroup) return;

        const currentIds = currentGroup.vendors.map(v => v.id);
        const isAllSelected = currentIds.every(id => selectedVendors.includes(id));

        if (isAllSelected) {
            setSelectedVendors(prev => prev.filter(id => !currentIds.includes(id)));
        } else {
            const uniqueIds = [...new Set([...selectedVendors, ...currentIds])];
            setSelectedVendors(uniqueIds);
            setExclusionReasons(prev => {
                const newReasons = { ...prev };
                currentIds.forEach(id => delete newReasons[id]);
                return newReasons;
            });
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
        } else if (!endDate) {
            alert('กรุณากำหนดวันปิดรับราคา');
        } else {
            alert('กรุณาเลือกผู้รับเหมาอย่างน้อย 1 ราย');
        }
    };

    const handleFinalConfirm = async () => {
        const selectedDetails = fetchedVendors.filter(v => selectedVendors.includes(v.id));
        const uniqueSelected = [];
        const map = new Map();
        for (const item of selectedDetails) {
            if(!map.has(item.id)){
                map.set(item.id, true);
                uniqueSelected.push(item);
            }
        }

        setIsSending(true);

        try {
            const emailPromises = uniqueSelected.map(async (vendor) => {
                const formData = new FormData();
                formData.append('project_id', data?.id || '');
                formData.append('category', vendor.jobTypeName || currentJobCategory);
                formData.append('status', 'รอ');
                formData.append('method', 'normal');
                formData.append('reason', 'เชิญผู้ขายตามทะเบียน (วิธีปกติ)');
                formData.append('vendor_name', vendor.name);
                formData.append('vendor_email', vendor.email || 'test@example.com');
                formData.append('end_date', endDate ? new Date(endDate).toISOString() : '');
                formData.append('selected_vendors', JSON.stringify(uniqueSelected));
                formData.append('exclusion_reasons', JSON.stringify(exclusionReasons));
                appendFilesToFormData(formData, attachedFiles);

                const response = await fetch('http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/services/send_email.php', {
                    method: 'POST',
                    body: formData,
                });

                if (!response.ok) {
                    throw new Error(`เซิร์ฟเวอร์ตอบกลับผิดพลาดสำหรับ ${vendor.name} (HTTP ${response.status})`);
                }

                const result = await response.json();
                if (result.status !== 'success') {
                    throw new Error(`ส่งหา ${vendor.name} ไม่สำเร็จ: ${result.message}`);
                }
                return result;
            });

            await Promise.all(emailPromises);
            alert(`✅ ส่งจดหมายเชิญเรียบร้อย!\n\nจำนวน: ${uniqueSelected.length} ราย`);
        } catch (error) {
            console.error('Error sending email:', error);
            alert(`❌ เกิดข้อผิดพลาดบางรายการ: ${error.message}`);
        } finally {
            setIsSending(false);
        }
    };

    // --- View: Review Mode ---
    if (isReviewMode) {
        // (ส่วน Review Mode เหมือนเดิม)
        const selectedDetailsAll = fetchedVendors.filter(v => selectedVendors.includes(v.id));
        const uniqueReviewList = [];
        const map = new Map();
        selectedDetailsAll.forEach(item => {
            if(!map.has(item.id)){
                map.set(item.id, true);
                uniqueReviewList.push(item);
            }
        });

        const dateDisplay = endDate 
            ? new Date(endDate).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })
            : '-';

        return (
            <ReviewSummaryLayout
                title="ตรวจสอบรายชื่อก่อนส่ง (วิธีปกติ)"
                description={`ตรวจสอบรายชื่อผู้รับเหมา (${uniqueReviewList.length} ราย)`}
                icon={<FileText size={28} className="text-white" />}
                endDate={dateDisplay}
                files={attachedFiles}
                onBack={() => setIsReviewMode(false)}
                onConfirm={handleFinalConfirm}
                confirmText={isSending ? "กำลังส่งข้อมูล..." : "ยืนยันการส่งจดหมาย"}
                isSending={isSending}
                themeColor="blue"
            >
                {/* ... เนื้อหา Review ... */}
                <div className="space-y-6">
                    <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl border border-slate-700/50">
                        <span className="text-slate-300 font-semibold">รายชื่อผู้รับเหมา:</span>
                        <span className="text-blue-400 font-black text-2xl">{uniqueReviewList.length} <span className="text-sm text-slate-400">ราย</span></span>
                    </div>
                    <div className="bg-slate-900/30 border border-slate-700/50 rounded-xl max-h-96 overflow-y-auto p-3 space-y-2">
                        {uniqueReviewList.map((vendor) => (
                            <div key={vendor.id} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/30">
                                <div className="flex flex-col">
                                    <span className="text-slate-200 font-bold">{vendor.name}</span>
                                    <span className="text-xs text-slate-400 mt-1">{vendor.email}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </ReviewSummaryLayout>
        );
    }

    // --- View: Form Mode ---
    const currentGroup = groupedVendors.find(g => g.title === activeJobType);
    const isAllSelectedInGroup = currentGroup 
        ? currentGroup.vendors.every(v => selectedVendors.includes(v.id)) 
        : false;

    return (
        // ✅ 1. Wrapper นี้สำคัญมาก: สร้างพื้นหลังสีน้ำเงินเข้มให้เต็มหน้าจอ
        <div className="min-h-screen bg-[#0f172a] py-10 px-4 font-prompt"> 
            
            {/* Animated Background Effect */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            </div>

            <div className="max-w-5xl mx-auto space-y-6 relative z-10">
                
                {/* Header Title */}
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-900/50">
                        <Shield size={28} className="text-white" strokeWidth={2.5} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                            วิธีประกวดราคา (Normal)
                            <span className="text-sm bg-emerald-500 text-white px-3 py-1 rounded-full shadow-md">
                                วิธีปกติ
                            </span>
                        </h1>
                        <p className="text-slate-400 text-sm mt-1 flex items-center gap-2">
                            <Users size={14} /> เลือกผู้รับเหมาตามประเภทงาน
                        </p>
                    </div>
                </div>

                {/* Date Setting Section */}
                <DateSettingSection endDate={endDate} setEndDate={setEndDate} />

                {/* Info Banner */}
                <div className="bg-[#1e293b] border border-blue-900/50 rounded-xl p-4 flex gap-4 text-blue-200 shadow-md">
                    <AlertCircle size={24} className="text-blue-500 shrink-0 mt-1" />
                    <div>
                        <p className="font-bold mb-1">คำแนะนำการใช้งาน</p>
                        <p className="text-sm opacity-80">ระบบดึงรายชื่อผู้รับเหมาทั้งหมด กรุณาเลือก <strong className="text-white">"ประเภทงาน"</strong> ด้านล่างเพื่อค้นหาผู้รับเหมา</p>
                    </div>
                </div>

            
                <div className="bg-gradient-to-br from-slate-800 to-slate-850 border border-slate-700/50 rounded-xl shadow-xl p-6 min-h-[400px]">
                    {isLoading ? (
                        <div className="text-center py-20 text-slate-400">Loading...</div>
                    ) : fetchedVendors.length === 0 ? (
                         <div className="text-center py-20 text-slate-400">ไม่พบข้อมูล</div>
                    ) : (
                        <div className="space-y-6">
                            
                            {/* Filter Section */}
                            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 pb-6 border-b border-gray-100">
                                <div className="w-full md:w-1/2">
                                    <label className="block text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                                        <Filter size={14} className="text-blue-600" />
                                        เลือกประเภทงาน (Job Type)
                                    </label>
                                    <div className="relative">
                                        {/* Dropdown: สีเทาเข้ม ตามรูปต้นฉบับ */}
                                        <select 
                                            value={activeJobType}
                                            onChange={(e) => setActiveJobType(e.target.value)}
                                            className="block w-full pl-4 pr-10 py-3 bg-[#64748b] text-white border-none rounded-lg focus:ring-2 focus:ring-blue-400 font-medium appearance-none cursor-pointer shadow-sm"
                                        >
                                            <option value="" className="bg-white text-slate-700">-- กรุณาเลือกประเภทงาน --</option>
                                            {groupedVendors.map(group => (
                                                <option key={group.title} value={group.title} className="bg-white text-slate-700">
                                                    {group.title} - {group.typeName} ({group.vendors.length})
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                                    </div>
                                </div>

                                {/* ปุ่ม Cancel Group */}
                                {currentGroup && (
                                    <button 
                                        type="button"
                                        onClick={handleSelectAllInGroup}
                                        className={`px-6 py-2.5 rounded-lg font-bold text-sm transition-all shadow-md flex items-center gap-2 ${
                                            isAllSelectedInGroup 
                                            ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-200' 
                                            : 'bg-blue-500 hover:bg-blue-600 text-white shadow-blue-200'
                                        }`}
                                    >
                                        <CheckCircle size={18} />
                                        {isAllSelectedInGroup ? 'ยกเลิกทั้งหมด' : 'เลือกทั้งหมด'}
                                    </button>
                                )}
                            </div>

                          
                            {currentGroup ? (
                                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                                    {/* Header: สีเทาเข้ม (ตามรูปต้นฉบับ) */}
                                    <div className="bg-[#64748b] px-6 py-3 flex justify-between items-center">
                                        <h3 className="text-white font-bold text-lg">{currentGroup.typeName}</h3>
                                        <span className="bg-white/20 text-white text-xs px-2 py-1 rounded">Code: {currentGroup.title}</span>
                                    </div>

                                  
                                    <div className="p-4 space-y-3 bg-slate-50">
                                        {currentGroup.vendors.map((vendor) => {
                                            const isSelected = selectedVendors.includes(vendor.id);
                                            return (
                                                <div 
                                                    key={vendor.id} 
                                                    className={`p-4 rounded-lg flex items-start gap-4 border transition-all ${
                                                        isSelected 
                                                        ? 'bg-blue-50 border-blue-200' 
                                                        : 'bg-white border-slate-200 hover:border-blue-300'
                                                    }`}
                                                >
                                                    <div className="pt-1">
                                                        <input
                                                            type="checkbox"
                                                            checked={isSelected}
                                                            onChange={() => handleToggleVendor(vendor.id)}
                                                            className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer accent-slate-700"
                                                        />
                                                    </div>

                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-start">
                                                            <label 
                                                                className={`font-bold text-lg cursor-pointer select-none ${isSelected ? 'text-blue-900' : 'text-slate-700'}`}
                                                                onClick={() => handleToggleVendor(vendor.id)}
                                                            >
                                                                {vendor.name}
                                                            </label>
                                                            {!isSelected && (
                                                                <span className="text-xs text-red-500 font-medium px-2 py-1 bg-red-50 rounded border border-red-100">
                                                                    ไม่เลือก
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                                                            <Mail size={14} /> {vendor.email}
                                                        </div>

                                                        {!isSelected && (
                                                            <div className="mt-3 animate-fadeIn">
                                                                <input
                                                                    type="text"
                                                                    placeholder="ระบุเหตุผลที่นำออก..."
                                                                    value={exclusionReasons[vendor.id] || ''}
                                                                    onChange={(e) => setExclusionReasons(prev => ({
                                                                        ...prev,
                                                                        [vendor.id]: e.target.value
                                                                    }))}
                                                                    className="w-full px-3 py-2 bg-white border border-red-200 rounded-lg text-slate-700 text-sm focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition-all placeholder:text-slate-400"
                                                                />
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-16 border-2 border-dashed border-gray-200 rounded-xl bg-slate-50/50">
                                    <Filter size={48} className="mx-auto mb-3 text-gray-300" />
                                    <p className="text-gray-400">กรุณาเลือกประเภทงานจากรายการด้านบน</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Submit Button */}
                <ActionSubmitButton
                    onClick={handleReview}
                    disabled={selectedVendors.length === 0 || !endDate || isLoading}
                    color="blue"
                    label="ตรวจสอบข้อมูล"
                    subLabel={`${selectedVendors.length} ราย`}
                />
            </div>
        </div>
    );
};

export default NormalForm;