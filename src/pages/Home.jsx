import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, Eye, Printer, PlayCircle, FolderOpen, ArrowRight, MoreHorizontal, Clock, CheckCircle, RotateCcw } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // --- 1. เพิ่ม State สำหรับ Pagination ---
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; // กำหนดจำนวนแถวต่อหน้า

    const fetchData = async () => {
        try {
            setIsLoading(true);
            // URL เดิมของคุณ
            const response = await fetch('http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/src/routes/api.php');
            const data = await response.json();

            if (Array.isArray(data)) {
                data.sort((a, b) => {
                    const idA = Number(a.JR_Id || a.jr_id || 0);
                    const idB = Number(b.JR_Id || b.jr_id || 0);
                    return idB - idA;
                });
                const mappedData = data.map(item => {
                    const savedStatus = localStorage.getItem(`job_status_${item.id}`);

                    let materialsArray = [];
                    if (typeof item.materials === 'string') {
                        materialsArray = item.materials.split(',').map(s => s.trim());
                    } else if (Array.isArray(item.materials)) {
                        materialsArray = item.materials;
                    }

                    return {
                        id: item.JR_Id || item.jr_id,
                        jrNumber: item.JR_Number || item.jrNumber,
                        jrTitle: item.JR_Title || item.jrTitle,
                        workType: item.WorkType_ID || item.workType,
                        currentStatus: item.StatusName,
                    };
                });
                setJobs(mappedData);
            } else {
                console.error("Data received is not an array:", data);
                setJobs([]);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const handleStorageChange = () => fetchData();
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    // --- 2. รีเซ็ตหน้าเป็น 1 เมื่อมีการค้นหา ---
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    const getJobName = (job) => {
        const materialList = Array.isArray(job.materials)
            ? job.materials.join(', ')
            : (job.materials || '');
        return `${job.category || '-'}: ${materialList}`;
    };

    const handleActionClick = (id) => {
        navigate(`/auction/${id}`);
    };

    const handleResetStatus = () => {
        if (window.confirm('ยืนยันการรีเซ็ตสถานะงานทั้งหมดกลับเป็นค่าเริ่มต้น?')) {
            jobs.forEach(job => {
                localStorage.removeItem(`job_status_${job.id}`);
            });
            fetchData();
        }
    };

    // --- 3. คำนวณข้อมูลที่จะแสดงในหน้านี้ ---

    // 3.1 กรองข้อมูลจากการค้นหาก่อน
    const filteredJobs = jobs.filter(job =>
        (job.jrNumber || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        getJobName(job).toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 3.2 คำนวณ index เริ่มต้นและสิ้นสุด
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    // 3.3 ตัดข้อมูลเฉพาะหน้าปัจจุบัน (Slice)
    const currentJobs = filteredJobs.slice(indexOfFirstItem, indexOfLastItem);

    // 3.4 คำนวณจำนวนหน้าทั้งหมด
    const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);

    // 3.5 ฟังก์ชันเปลี่ยนหน้า
    const goToNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const goToPrevPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    // Component ย่อย (คงเดิม)
    const StatusBadge = ({ status }) => {
        const styles = {
            'รอสืบราคา': 'bg-blue-50 text-blue-700 border-blue-200',
            'รอประกวดราคา': 'bg-amber-50 text-amber-700 border-amber-200',
            'รออนุมัติ': 'bg-orange-50 text-orange-700 border-orange-200',
            'เสร็จสิ้น': 'bg-emerald-50 text-emerald-700 border-emerald-200',
        };
        const icons = {
            'รอสืบราคา': <Clock size={12} className="mr-1" />,
            'รอประกวดราคา': <FileText size={12} className="mr-1" />,
            'รออนุมัติ': <MoreHorizontal size={12} className="mr-1" />,
            'เสร็จสิ้น': <CheckCircle size={12} className="mr-1" />,
        };

        return (
            <span className={`inline-flex items-center py-1 px-2.5 rounded-full text-xs font-semibold border ${styles[status] || 'bg-gray-50 text-gray-600'} transition-all`}>
                {icons[status]} {status}
            </span>
        );
    };

    const ActionButton = ({ id, status }) => {
        if (status === 'รออนุมัติ') {
            return (
                <button className="flex items-center justify-center gap-2 bg-gray-100 text-gray-500 border border-gray-200 px-4 py-2 rounded-lg font-medium text-xs w-full md:w-auto min-w-[130px] cursor-default">
                    <Clock size={16} />
                    <span>รอผลอนุมัติ</span>
                </button>
            );
        }

        switch (status) {
            case 'รอสืบราคา':
                return (
                    <button onClick={() => handleActionClick(id)} className="group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-xs shadow-md shadow-blue-200 hover:shadow-lg transition-all w-full md:w-auto min-w-[130px]">
                        <PlayCircle size={16} />
                        <span>การสืบราคา</span>
                        <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -ml-2 group-hover:ml-0 transition-all text-blue-200" />
                    </button>
                );
            case 'รอประกวดราคา':
                return (
                    <button onClick={() => handleActionClick(id)} className="group flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-medium text-xs shadow-md shadow-amber-200 hover:shadow-lg transition-all w-full md:w-auto min-w-[130px]">
                        <FolderOpen size={16} />
                        <span>เปิดซอง</span>
                    </button>
                );
            case 'เสร็จสิ้น':
                return (
                    <button className="flex items-center justify-center gap-2 bg-white text-emerald-600 hover:bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-lg font-medium text-xs transition-all w-full md:w-auto min-w-[130px]">
                        <Printer size={16} />
                        <span>พิมพ์ผล</span>
                    </button>
                );
            default:
                return (
                    <button className="flex items-center justify-center gap-2 bg-white text-slate-500 hover:bg-slate-50 border border-slate-200 px-4 py-2 rounded-lg font-medium text-xs transition-all w-full md:w-auto min-w-[130px]">
                        <Eye size={16} />
                        <span>ดูรายละเอียด</span>
                    </button>
                );
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pt-8 pb-12">
            <div className="container mx-auto px-4 max-w-7xl">

                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">รายการงานประมูล</h1>
                        <p className="text-slate-500 text-sm mt-1">รายการงานทั้งหมดที่รอการดำเนินการสืบราคา</p>
                    </div>

                    <div className="flex gap-3 w-full lg:w-auto">
                        <div className="relative w-full lg:w-96 group">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                <Search size={18} />
                            </span>
                            <input
                                type="text"
                                className="w-full py-2.5 pl-10 pr-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 text-sm shadow-sm transition-all placeholder:text-slate-400"
                                placeholder="ค้นหาเลขที่ JR, ชื่องาน..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <button
                            onClick={handleResetStatus}
                            className="flex items-center justify-center px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 hover:text-red-600 transition-colors shadow-sm"
                            title="โหลดข้อมูลใหม่"
                        >
                            <RotateCcw size={18} />
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    <div className="bg-white p-5 rounded-2xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 hover:shadow-md transition-all cursor-pointer group relative overflow-hidden">
                        <div className="absolute right-0 top-0 w-16 h-16 bg-blue-50 rounded-bl-full -mr-2 -mt-2 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                    <Clock size={20} />
                                </div>
                                <span className="text-sm font-semibold text-slate-500">รอสืบราคา</span>
                            </div>
                            <p className="text-3xl font-bold text-slate-800">{jobs.filter(j => j.currentStatus === 'รอสืบราคา').length}</p>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 opacity-60">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><FolderOpen size={20} /></div>
                            <span className="text-sm font-semibold text-slate-500">รอประกวดราคา</span>
                        </div>
                        <p className="text-3xl font-bold text-slate-800">{jobs.filter(j => j.currentStatus === 'รอประกวดราคา').length}</p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><MoreHorizontal size={20} /></div>
                            <span className="text-sm font-semibold text-slate-500">รออนุมัติ</span>
                        </div>
                        <p className="text-3xl font-bold text-slate-800">{jobs.filter(j => j.currentStatus === 'รออนุมัติ').length}</p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 opacity-60">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><CheckCircle size={20} /></div>
                            <span className="text-sm font-semibold text-slate-500">เสร็จสิ้น</span>
                        </div>
                        <p className="text-3xl font-bold text-slate-800">{jobs.filter(j => j.currentStatus === 'เสร็จสิ้น').length}</p>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/80 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                                    <th className="py-5 px-6 font-semibold w-16 text-center">JR ID</th>
                                    <th className="py-5 px-4 font-semibold w-40">JR Number</th>
                                    <th className="py-5 px-4 font-semibold">รายละเอียดงาน</th>
                                    <th className="py-5 px-4 font-semibold text-right w-36">WORK TYPE</th>
                                    <th className="py-5 px-4 font-semibold text-center w-36">สถานะ</th>
                                    <th className="py-5 px-6 font-semibold text-center w-48">การดำเนินการ</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm">
                                {isLoading ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-8 text-slate-400">
                                            กำลังโหลดข้อมูล...
                                        </td>
                                    </tr>
                                ) : filteredJobs.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-8 text-slate-400">
                                            ไม่พบข้อมูลในระบบ
                                        </td>
                                    </tr>
                                ) : (
                                    currentJobs.map((job, index) => {
                                        const status = job.currentStatus || 'รอสืบราคา';

                                        return (
                                            <tr key={job.id || index} className="hover:bg-blue-50/30 transition-colors group">
                                                <td className="py-6 px-6 text-slate-400 text-center font-medium">
                                                    {indexOfFirstItem + index + 1}
                                                </td>

                                                <td className="py-6 px-4 align-top">
                                                    <div className="font-bold text-slate-700 mb-2">{job.jrNumber}</div>
                                                </td>

                                                <td className="py-6 px-4 align-top">
                                                    <div className="text-slate-800 font-medium text-[15px] mb-1 group-hover:text-blue-600 transition-colors cursor-pointer">
                                                        {job.jrTitle}
                                                    </div>
                                                </td>

                                                <td className="py-6 px-4 text-right align-top">
                                                    <span className="font-mono text-slate-600 bg-slate-100 px-2 py-1 rounded text-xs font-semibold">
                                                        {job.WorkType_ID || job.workType || '-'}
                                                    </span>
                                                </td>

                                                <td className="py-6 px-4 text-center align-top pt-6">
                                                    {job.currentStatus}
                                                </td>

                                                <td className="py-6 px-6 text-center align-top pt-5">
                                                    <div className="flex justify-center">
                                                        <button
                                                            onClick={() => navigate(`/auction/${job.id}`)}

                                                            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-xs shadow-md transition-all hover:scale-105"
                                                        >
                                                            <PlayCircle size={16} />
                                                            <span>เริ่มสืบราคา</span>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* ⚠️ ส่วน Footer สำหรับ Pagination */}
                    <div className="p-4 border-t border-slate-200 bg-slate-50 text-slate-500 text-xs flex justify-between items-center">
                        <span className="font-medium">
                            แสดง {filteredJobs.length > 0 ? indexOfFirstItem + 1 : 0} ถึง {Math.min(indexOfLastItem, filteredJobs.length)} จากทั้งหมด {filteredJobs.length} รายการ
                        </span>

                        <div className="flex gap-2 items-center">
                            {/* แสดงเลขหน้า */}
                            <span className="mr-2 hidden sm:inline text-slate-400">
                                หน้า {currentPage} / {totalPages || 1}
                            </span>

                            <button
                                onClick={goToPrevPage}
                                disabled={currentPage === 1}
                                className="px-4 py-2 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                            >
                                ย้อนกลับ
                            </button>
                            <button
                                onClick={goToNextPage}
                                disabled={currentPage === totalPages || totalPages === 0}
                                className="px-4 py-2 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                            >
                                ถัดไป
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Home;