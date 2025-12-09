import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';

// import { jobData } from '../data/mockData';
// import { documentSets } from '../data/documentData';

import JobDetailsCard from '../components/common/JobDetailsCard';
import ContentModal from '../components/modals/ContentModal';
import PdfPreviewModal from '../components/modals/PdfPreviewModal';
import SpecialForm from '../components/forms/SpecialForm';
import NormalForm from '../components/forms/NormalForm';

const Auction = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // 1. สร้าง State สำหรับเก็บข้อมูลงานที่ดึงมาจาก Backend
    const [jobData, setJobData] = useState(null);
    const [loading, setLoading] = useState(true);

    // State สำหรับไฟล์และ Modal
    const [attachedFiles, setAttachedFiles] = useState([]); // เริ่มต้นเป็น array ว่าง
    const [initialDocData, setInitialDocData] = useState({ materials: {}, labor: {}, files: [] });

    const [activeModal, setActiveModal] = useState(null);
    const [previewFile, setPreviewFile] = useState(null);
    const [isReviewMode, setIsReviewMode] = useState(false);

    // 2. ฟังก์ชันดึงข้อมูลจาก Backend
    useEffect(() => {
        const fetchJobDetail = async () => {
            try {
                setLoading(true);
                const response = await fetch(`http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/src/routes/api.php?id=${id}`);
                const foundJob = await response.json();

                if (foundJob && !foundJob.message && !foundJob.error) {

                    // แปลง Materials String -> Array
                    let materialsArray = [];
                    if (typeof foundJob.materials === 'string') {
                        materialsArray = foundJob.materials.split(',').map(s => s.trim());
                    }

                    // Map ข้อมูล (ไม่ต้องใช้ .find แล้ว เพราะ Backend ส่งมาตัวเดียวที่ถูกต้องแน่ๆ)
                    const mappedData = {
                        id: foundJob.JR_Id,
                        jrNumber: foundJob.JR_Number,
                        category: foundJob.JR_Title,
                        // materials: materialsArray,
                        // medianPrice: Number(foundJob.median_price) || 0,
                        // method: foundJob.method || 'normal',
                        // urgentType: foundJob.urgent_type,
                        // status: foundJob.StatusName || 'รอสืบราคา'
                    };

                    setJobData(mappedData);

                    // จำลองข้อมูลเอกสาร (เนื่องจาก Backend ยังไม่มีตารางไฟล์)
                    // เราจะเอา materials มาใส่เป็นรายการเบื้องต้น
                    setInitialDocData({
                        materials: { list: materialsArray },
                        labor: {},
                        files: []
                    });
                } else {
                    setJobData(null); // ไม่พบข้อมูล
                }

            } catch (error) {
                console.error("Error fetching job details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchJobDetail();
    }, [id]);

    // Scroll to top เมื่อเปลี่ยนหน้า
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    // 3. แสดง Loading หรือ Error
    if (loading) return <div className="text-center mt-20 text-slate-500">กำลังโหลดข้อมูล...</div>;
    if (!jobData) return <div className="text-center mt-20 text-red-500">ไม่พบข้อมูลงานนี้ในระบบ</div>;

    // --- ฟังก์ชันจัดการเมื่อกดปุ่มจากการ์ด ---
    const handleCardAction = (actionType) => {
        if (actionType === 'materials') {
            setPreviewFile(initialDocData.materials); // อาจต้องปรับ Logic นี้ตามการใช้งานจริง
        } else if (actionType === 'labor') {
            setPreviewFile(initialDocData.labor);
        } else if (actionType === 'files') {
            setActiveModal('files');
        }
    };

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

                {/* Job Card (ส่ง jobData ที่มาจาก Backend เข้าไป) */}
                {!isReviewMode && (
                    <JobDetailsCard
                        data={jobData}
                        onOpenModal={handleCardAction}
                    />
                )}

                {/* Forms (เลือกฟอร์มตาม method) */}
                <div className="animate-fade-in-up">
                    {jobData.method === 'urgent' ? (
                        <SpecialForm
                            data={jobData}
                            isReviewMode={isReviewMode}
                            setIsReviewMode={setIsReviewMode}
                            attachedFiles={attachedFiles}
                        />
                    ) : (
                        <NormalForm
                            data={jobData}
                            isReviewMode={isReviewMode}
                            setIsReviewMode={setIsReviewMode}
                            attachedFiles={attachedFiles}
                        />
                    )}
                </div>
            </div>

            {/* --- Modal สำหรับแสดงรายการไฟล์แนบ --- */}
            <ContentModal
                isOpen={!!activeModal}
                onClose={() => setActiveModal(null)}
                type={activeModal}
                data={initialDocData}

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