import React, { useRef } from 'react';

const FileManagementSection = ({ files, setFiles, title, onPreview }) => {
    const fileInputRef = useRef(null);

    // 1. Logic เพิ่มไฟล์
    const handleAddFile = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            const newFiles = Array.from(e.target.files).map(file => ({
                // สร้าง object จำลองเพื่อให้แสดงผลได้ทันที (ในงานจริงอาจต้องรอ response จาก server)
                fileObject: file, // เก็บไฟล์ต้นฉบับไว้
                name: file.name,
                size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
                date: new Date().toLocaleDateString('th-TH'),
                url: URL.createObjectURL(file) // สร้าง URL จำลองสำหรับ Preview/Download ไฟล์ที่เพิ่งอัป
            }));
            
            setFiles(prev => [...prev, ...newFiles]);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    // 2. Logic ลบไฟล์
    const handleRemoveFile = (indexToRemove) => {
        setFiles(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    // 3. Logic ดาวน์โหลด
    const handleDownload = (file) => {
        const fileUrl = file.url || (file.fileObject ? URL.createObjectURL(file.fileObject) : null);
        
        if (!fileUrl) {
            alert("ไม่สามารถดาวน์โหลดไฟล์ได้ (ไม่มี URL)");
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

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            {/* --- Header: ชื่อหัวข้อ + ปุ่มเพิ่มไฟล์ --- */}
            <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2 text-slate-800 font-bold text-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                    {title || "เอกสารแนบ"}
                </div>

                <div>
                    <input 
                        type="file" 
                        accept=".pdf,.jpg,.png,.xlsx" 
                        multiple 
                        onChange={handleAddFile} 
                        className="hidden" 
                        ref={fileInputRef}
                        id="file-upload-header"
                    />
                    <label 
                        htmlFor="file-upload-header" 
                        className="cursor-pointer flex items-center gap-1 text-sm font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors border border-blue-200 shadow-sm"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        เพิ่มไฟล์
                    </label>
                </div>
            </div>

            {/* --- List: รายการไฟล์ --- */}
            <div className="space-y-3">
                {files.length > 0 ? (
                    <div className="space-y-2">
                        {files.map((file, index) => (
                            <div key={index} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all">
                                {/* ส่วนซ้าย: ไอคอน + ชื่อไฟล์ */}
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <div className="bg-red-50 p-2 rounded text-red-500 border border-red-100">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-slate-700 truncate">{file.name}</p>
                                        <p className="text-xs text-gray-400">{file.size || 'Unknown size'} • {file.date || '-'}</p>
                                    </div>
                                </div>

                                {/* ส่วนขวา: Action Buttons (รวม Preview, Download, Remove) */}
                                <div className="flex items-center gap-2 pl-4">
                                    
                                    {/* 1. ปุ่ม Preview (สีฟ้า) */}
                                    <button 
                                        onClick={() => onPreview && onPreview(file)}
                                        className="px-3 py-1.5 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                        ดูตัวอย่าง
                                    </button>

                                    {/* 2. ปุ่ม Download (ไอคอนลูกศรลง) */}
                                    <button 
                                        onClick={() => handleDownload(file)}
                                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-colors"
                                        title="ดาวน์โหลด"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                        </svg>
                                    </button>

                                    {/* 3. ปุ่ม Remove (กากบาท) */}
                                    <button 
                                        onClick={() => handleRemoveFile(index)}
                                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        title="ลบไฟล์"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>

                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-400 text-sm bg-slate-50 rounded-lg border border-dashed border-slate-200">
                        ยังไม่มีไฟล์แนบในรายการ
                    </div>
                )}
            </div>
        </div>
    );
};

export default FileManagementSection;