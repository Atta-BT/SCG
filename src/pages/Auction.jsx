import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import JobDetailsCard from '../components/common/JobDetailsCard';
import ContentModal from '../components/modals/ContentModal';
import PdfPreviewModal from '../components/modals/PdfPreviewModal';
import SpecialForm from '../components/forms/SpecialForm';
import NormalForm from '../components/forms/NormalForm';

const Auction = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // 1. สร้าง State สำหรับเก็บข้อมูลงาน
    const [jobData, setJobData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);

    // State สำหรับไฟล์และ Modal
    const [attachedFiles, setAttachedFiles] = useState([]);
    const [initialDocData, setInitialDocData] = useState({ materials: {}, labor: {}, files: [] });

    const [activeModal, setActiveModal] = useState(null);
    const [previewFile, setPreviewFile] = useState(null);
    const [isReviewMode, setIsReviewMode] = useState(false);

    // 2. ฟังก์ชันดึงข้อมูลจาก Backend
    useEffect(() => {
        const fetchJobDetail = async () => {
            try {
                setLoading(true);
                setFetchError(null);
                // ⚠️ ตรวจสอบ URL ให้ตรงกับ Server ของคุณ (ถ้าใช้ Controller อาจต้องมี ?action=get_by_id)
                const response = await fetch(`http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/src/routes/api.php?id=${id}`);

                if (!response.ok) {
                    throw new Error(`ไม่สามารถดึงข้อมูลงานได้ (HTTP ${response.status})`);
                }

                const foundJob = await response.json();

                // เช็คว่ามีข้อมูลและไม่มี Error
                if (foundJob && !foundJob.message && !foundJob.error) {

                    // แปลง Materials String -> Array (เผื่อใช้)
                    let materialsArray = [];
                    if (typeof foundJob.materials === 'string') {
                        materialsArray = foundJob.materials.split(',').map(s => s.trim());
                    }

                    // ✅ จุดแก้ไขสำคัญ: Map ข้อมูลให้ตรงกับที่ Backend ส่งมา
                    const mappedData = {
                        id: foundJob.Bidding_ID,       // ใช้ Bidding_ID
                        jrNumber: foundJob.Job_ID,     // ใช้ Job_ID
                        statusId: Number(foundJob.Status_ID),
                        workTypeId: foundJob.WorkType_ID,
                        methodTypeId: Number(foundJob.Method_Type_ID),
                        methodName: foundJob.Method_Name,

                        materials: materialsArray
                    };

                    setJobData(mappedData);

                    // ตั้งค่าเริ่มต้นสำหรับเอกสาร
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
                setFetchError(error.message || 'เกิดข้อผิดพลาดในการดึงข้อมูลงาน');
                setJobData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchJobDetail();
    }, [id]);

    // Scroll to top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    // 3. แสดง Loading หรือ Error
    if (loading) return (
        <div className="flex justify-center items-center h-screen bg-slate-50">
            <div className="animate-pulse text-slate-500 font-medium">กำลังโหลดข้อมูล...</div>
        </div>
    );

    if (!jobData) return (
        <div className="flex flex-col justify-center items-center h-screen bg-slate-50 gap-4">
            <div className="text-red-500 font-bold text-xl">
                {fetchError || 'ไม่พบข้อมูลงานนี้ในระบบ'}
            </div>
            {fetchError && (
                <p className="text-slate-500 text-sm">กรุณาลองใหม่อีกครั้ง หรือติดต่อผู้ดูแลระบบ</p>
            )}
            <button onClick={() => navigate('/')} className="text-blue-600 hover:underline">กลับหน้าหลัก</button>
        </div>
    );

    // --- ฟังก์ชันจัดการ Modal ---
    const handleCardAction = (actionType) => {
        if (actionType === 'materials') {
            // Logic การพรีวิว Materials (ปรับตามต้องการ)
            alert(`รายการวัสดุ: ${initialDocData.materials.list.join(', ')}`);
        } else if (actionType === 'files') {
            setActiveModal('files');
        }
    };

    return (
        <div className="flex justify-center min-h-screen bg-slate-900 p-6 font-sans relative">
            <div className="w-full max-w-5xl space-y-6">

                {/* ปุ่มย้อนกลับ */}
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium mb-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    ย้อนกลับ
                </button>

                {/* Job Card (แสดงรายละเอียดงาน) */}
                {!isReviewMode && (
                    <JobDetailsCard
                        data={jobData}
                        onOpenModal={handleCardAction}
                    />
                )}

                {/*  Forms Selection (เลือกฟอร์มตาม biddingType) */}
                <div className="animate-fade-in-up">
                    {/* เช็คค่า biddingType ที่ได้จาก Database */}
                    {jobData.methodTypeId === 2 ? (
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

            {/* --- Modals --- */}
            <ContentModal
                isOpen={!!activeModal}
                onClose={() => setActiveModal(null)}
                type={activeModal}
                data={initialDocData}
                files={attachedFiles}
                setFiles={setAttachedFiles}
                onPreviewFile={(file) => setPreviewFile(file)}
            />

            <PdfPreviewModal
                file={previewFile}
                onClose={() => setPreviewFile(null)}
            />
        </div>
    );
};

export default Auction;