import React, { useRef } from 'react'; // ✨ 1. ต้อง Import useRef

const ContentModal = ({ isOpen, onClose, type, data, files, setFiles, onPreviewFile }) => {
    
    // ✨ 2. สร้าง Ref สำหรับ input file เพื่อให้กดปุ่มสวยๆ แล้วไปเรียก input ที่ซ่อนอยู่ได้
    const fileInputRef = useRef(null);

    if (!isOpen) return null;

    // --- Logic เพิ่มไฟล์ (ทำงานจริง) ---
    const handleAddFile = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            // แปลง FileList เป็น Array และสร้าง Object ใหม่สำหรับแสดงผล
            const newFiles = Array.from(e.target.files).map(file => ({
                name: file.name,
                size: (file.size / 1024 / 1024).toFixed(2) + ' MB', // แปลง byte เป็น MB
                date: new Date().toLocaleDateString('th-TH'), // ใส่วันที่ปัจจุบัน
                url: URL.createObjectURL(file), // สร้าง URL ชั่วคราวสำหรับ Preview
                fileObject: file // เก็บไฟล์ต้นฉบับไว้ (เผื่อส่ง Backend)
            }));
            
            // ✨ สั่งอัปเดต State ผ่าน setFiles ที่รับมา
            if (setFiles) {
                setFiles(prev => [...prev, ...newFiles]);
            }
            
            // Reset input เพื่อให้เลือกไฟล์เดิมซ้ำได้ (กรณีลบแล้วอยากเพิ่มใหม่)
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    // --- Logic ลบไฟล์ (ทำงานจริง) ---
    const handleRemoveFile = (indexToRemove) => {
        if (setFiles) {
            setFiles(prev => prev.filter((_, index) => index !== indexToRemove));
        }
    };

    // --- Logic ดาวน์โหลด ---
    const handleDownload = (file) => {
        const fileUrl = file.url || (file.fileObject ? URL.createObjectURL(file.fileObject) : null);
        if (!fileUrl) {
            alert("ไม่พบ URL ของไฟล์นี้");
            return;
        }
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = file.name;
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const renderContent = () => {
        switch (type) {
            case 'materials':
                return (
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-blue-700 flex items-center gap-2">📦 รายการวัสดุ</h3>
                        {data.materials.length === 0 ? (
                            <div className="text-center py-8 text-gray-400 border-2 border-dashed rounded-lg">ไม่พบรายการวัสดุ</div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left text-gray-500">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                                        <tr>
                                            <th className="px-4 py-3">รายการ</th>
                                            <th className="px-4 py-3 text-right">จำนวน</th>
                                            <th className="px-4 py-3 text-right">ราคา/หน่วย</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.materials.map((item) => (
                                            <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
                                                <td className="px-4 py-3 font-medium text-gray-900">{item.name}</td>
                                                <td className="px-4 py-3 text-right">{item.qty} {item.unit}</td>
                                                <td className="px-4 py-3 text-right">{item.price.toLocaleString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                );
            case 'labor':
                return (
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-indigo-700 flex items-center gap-2">👷 ค่าแรงงาน</h3>
                        {data.labor.length === 0 ? (
                            <div className="text-center py-8 text-gray-400 border-2 border-dashed rounded-lg">ไม่พบรายการค่าแรง</div>
                        ) : (
                            <ul className="space-y-3">
                                {data.labor.map((item) => (
                                    <li key={item.id} className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg border border-indigo-100">
                                        <span className="text-slate-700 font-medium">{item.description}</span>
                                        <span className="text-indigo-700 font-bold">{item.amount.toLocaleString()} บ.</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                );
            case 'files':
                // ใช้ค่า files (จาก State) เป็นหลัก ถ้าไม่มีให้ใช้ data.files (ค่าเริ่มต้น)
                const displayFiles = files || data.files || []; 

                return (
                    <div>
                        {/* ✨ Header: เพิ่ม pr-12 เพื่อเว้นที่ให้ปุ่มปิด Modal */}
                        <div className="flex justify-between items-center mb-4 pr-12">
                            <h3 className="text-xl font-bold text-slate-700 flex items-center gap-2">
                                📂 ไฟล์แนบสำหรับผู้รับเหมา
                            </h3>
                            <div>
                                {/* Input ซ่อนไว้ */}
                                <input 
                                    type="file" 
                                    multiple 
                                    hidden 
                                    ref={fileInputRef} 
                                    onChange={handleAddFile} 
                                />
                                {/* ปุ่มกดเรียก input */}
                                <button 
                                    onClick={() => fileInputRef.current.click()}
                                    className="text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center gap-1 border border-blue-200"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                                    เพิ่มไฟล์
                                </button>
                            </div>
                        </div>

                        {displayFiles.length === 0 ? (
                            <div className="text-center py-8 text-gray-400 border-2 border-dashed rounded-lg">ไม่มีไฟล์แนบ</div>
                        ) : (
                            // List รายการไฟล์
                            <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar pr-1">
                                {displayFiles.map((file, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-sm transition-all bg-white">
                                        <div className="flex items-center gap-3 overflow-hidden">
                                            <div className="bg-red-100 p-2 rounded text-red-500 shrink-0">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-medium text-slate-800 truncate max-w-[150px] sm:max-w-xs">{file.name}</p>
                                                <p className="text-xs text-gray-400">{file.size} • {file.date}</p>
                                            </div>
                                        </div>
                                        
                                        <div className="flex gap-2 shrink-0">
                                            <button onClick={() => onPreviewFile(file)} className="px-3 py-1.5 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center gap-1">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                                <span className="hidden sm:inline">ดูตัวอย่าง</span>
                                            </button>

                                            <button onClick={() => handleDownload(file)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-colors" title="ดาวน์โหลด">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                            </button>

                                            {/* ✨ ปุ่มลบไฟล์ */}
                                            <button onClick={() => handleRemoveFile(index)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="ลบไฟล์">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 backdrop-blur-sm bg-slate-900/40">
            <div className="absolute inset-0" onClick={onClose}></div>
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 animate-scale-up max-h-[90vh] flex flex-col">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10 bg-white rounded-full p-1 shadow-sm border border-gray-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                
                <div className="overflow-y-auto custom-scrollbar pr-1">
                    {renderContent()}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end shrink-0">
                    <button onClick={onClose} className="px-4 py-2 bg-green-400 hover:bg-green-300 text-white rounded-lg font-medium transition-colors">ตกลง</button>
                </div>
            </div>
        </div>
    );
};

export default ContentModal;