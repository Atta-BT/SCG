import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobData } from '../data/mockData';
import { documentSets } from '../data/documentData';

// Import Components
import JobDetailsCard from '../components/common/JobDetailsCard';
import ContentModal from '../components/modals/ContentModal';
import PdfPreviewModal from '../components/modals/PdfPreviewModal';
import SpecialForm from '../components/forms/SpecialForm';
import NormalForm from '../components/forms/NormalForm';

const Auction = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const data = jobData.find(item => item.id === Number(id));

    // ดึงข้อมูลเริ่มต้นจาก Data
    const initialDocData = documentSets[id] || { materials: {}, labor: {}, files: [] };

    // ✨ 1. สร้าง State เก็บไฟล์ที่นี่ (เพื่อให้แก้ไขได้และค่าไม่หาย)
    const [attachedFiles, setAttachedFiles] = useState(initialDocData.files || []);

    const [activeModal, setActiveModal] = useState(null);
    const [previewFile, setPreviewFile] = useState(null);
    const [isReviewMode, setIsReviewMode] = useState(false);
 

    if (!data) return <div className="text-center mt-10">ไม่พบข้อมูล</div>;

    // --- ฟังก์ชันจัดการเมื่อกดปุ่มจากการ์ด ---
    const handleCardAction = (actionType) => {
        if (actionType === 'materials') {
            setPreviewFile(initialDocData.materials);
        } else if (actionType === 'labor') {
            setPreviewFile(initialDocData.labor);
        } else if (actionType === 'files') {
            setActiveModal('files');
        }
    };
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    return (
        <div className="flex justify-center min-h-screen bg-gray-50 p-6 font-sans relative">
            <div className="w-full max-w-5xl space-y-6">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium mb-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    กลับไปหน้าหลัก
                </button>
                
                {/* Job Card */}
                {!isReviewMode && (
                    <JobDetailsCard
                        data={data}
                        onOpenModal={handleCardAction}
                    />
                )}

                {/* Forms */}
                <div className="animate-fade-in-up">
                    {data.method === 'urgent' ? (
                        <SpecialForm data={data} isReviewMode={isReviewMode} setIsReviewMode={setIsReviewMode} attachedFiles={attachedFiles}/>
                    ) : (
                        <NormalForm data={data} isReviewMode={isReviewMode} setIsReviewMode={setIsReviewMode} attachedFiles={attachedFiles}/>
                    )}
                </div>
            </div>

            {/* --- Modal สำหรับแสดงรายการไฟล์แนบ (ปุ่มล่าง) --- */}
            <ContentModal
                isOpen={!!activeModal}
                onClose={() => setActiveModal(null)}
                type={activeModal}
                data={initialDocData}
                
                // ✨ 2. ส่ง State และ Function ลงไปให้ Modal
                files={attachedFiles} 
                setFiles={setAttachedFiles}
                
                onPreviewFile={(file) => setPreviewFile(file)}
            />

            {/* --- Modal สำหรับดู PDF --- */}
            <PdfPreviewModal
                file={previewFile}
                onClose={() => setPreviewFile(null)}
            />
        </div>
    );
};

export default Auction;