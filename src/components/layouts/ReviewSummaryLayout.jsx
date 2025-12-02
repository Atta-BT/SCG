import React from 'react';

const ReviewSummaryLayout = ({ 
  title, 
  description, 
  icon, 
  endDate, 
  files, // ✨ รับรายการไฟล์จาก State หลักที่ส่งเข้ามา
  onBack, 
  onConfirm, 
  confirmText = "ยืนยัน",
  themeColor = "blue",
  children 
}) => {
  
  const btnColorClass = themeColor === 'green' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700';
  const iconBgClass = themeColor === 'green' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600';

  // Helper: ฟังก์ชันเปิดดูไฟล์
  const handlePreview = (file) => {
      const fileUrl = file.url || (file.fileObject ? URL.createObjectURL(file.fileObject) : null);
      if (fileUrl) {
          window.open(fileUrl, '_blank');
      } else {
          alert("ไม่สามารถเปิดไฟล์ได้");
      }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-lg text-center">
        
        {/* Icon Header */}
        <div className="mb-6 flex justify-center">
          <div className={`${iconBgClass} p-4 rounded-full`}>
            {icon}
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
        <p className="text-slate-500 mb-8">{description}</p>

        <div className="text-left bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-5">
          
          {/* ส่วนแสดงวันที่ */}
          <div className="flex justify-between border-b border-gray-200 pb-3">
            <span className="text-gray-500 font-medium">สิ้นสุดการเสนอราคา:</span>
            <span className="font-bold text-slate-800">
              {endDate ? endDate.toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }) : '-'}
            </span>
          </div>

          {/* ✨ ส่วนแสดงไฟล์แนบ (เขียน Loop แสดงผลเอง ไม่ใช้ FileManagementSection) */}
          <div className="border-b border-gray-200 pb-3">
            <div className="flex justify-between items-center mb-2">
                <span className="text-gray-500 font-medium">
                    ไฟล์เอกสารแนบ ({files?.length || 0}):
                </span>
            </div>
            
            {files && files.length > 0 ? (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                    {files.map((file, index) => (
                        <div key={index} className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                            {/* ชื่อไฟล์และไอคอน */}
                            <div className="flex items-center gap-3 overflow-hidden">
                                <div className="bg-red-50 p-1.5 rounded text-red-500 shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-medium text-slate-700 truncate">{file.name}</p>
                                    <p className="text-xs text-gray-400">{file.size || '-'}</p>
                                </div>
                            </div>

                            {/* ปุ่มดูตัวอย่าง (มีแค่ปุ่มนี้ เพราะอยู่ในหน้าตรวจสอบ) */}
                            <button 
                                onClick={() => handlePreview(file)}
                                className="text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded transition-colors whitespace-nowrap flex items-center gap-1"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                ดูตัวอย่าง
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="py-4 text-center text-gray-400 text-sm italic bg-white border border-dashed border-gray-200 rounded-lg">
                    - ไม่มีไฟล์แนบ -
                </div>
            )}
          </div>

          {/* ส่วนแสดงเนื้อหาเฉพาะ (Children - เช่น รายชื่อผู้รับเหมา) */}
          <div>
             {children}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <button 
            onClick={onBack}
            className="flex-1 py-3 px-4 bg-white border-2 border-gray-200 text-gray-600 font-bold rounded-lg hover:bg-gray-50 transition-colors"
          >
            กลับไปแก้ไข
          </button>
          <button 
            onClick={onConfirm}
            className={`flex-1 py-3 px-4 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex justify-center items-center gap-2 ${btnColorClass}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewSummaryLayout;