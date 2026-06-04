import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    FileText,
    Eye,
    PlayCircle,
    FolderOpen,
    MoreHorizontal,
    Clock,
    CheckCircle,
    RotateCcw,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    Database,
    Sparkles,
    TrendingUp
} from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);

    // --- Pagination Config ---
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const [statusFilter, setStatusFilter] = useState(null);

    // --- Fetch Data ---
    const fetchData = async () => {
        try {
            setIsLoading(true);
            setFetchError(null);
            const response = await fetch('http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/src/routes/api.php');

            if (!response.ok) {
                throw new Error(`เซิร์ฟเวอร์ตอบกลับผิดพลาด (HTTP ${response.status})`);
            }

            const data = await response.json();

            if (Array.isArray(data)) {
                data.sort((a, b) => {
                    const idA = Number(a.Bidding_ID || 0);
                    const idB = Number(b.Bidding_ID || 0);
                    return idB - idA;
                });

                const mappedData = data.map(item => {
                    const mTypeID = Number(item.Method_Type_ID);
                    let materialsStr = '';
                    if (typeof item.materials === 'string') {
                        materialsStr = item.materials;
                    } else if (Array.isArray(item.materials)) {
                        materialsStr = item.materials.join(', ');
                    }

                    return {
                        // id: item.Bidding_ID || item.bidding_id,
                        // jrNumber: item.Job_ID || item.job_id,
                        // currentStatus: item.Status_Name || 'รอสืบราคา',
                        // statusId: Number(item.Status_ID),
                        // materials: materialsStr,
                        // methodTypeId: mTypeID,
                        // biddingType: item.Method_Name || (mTypeID === 2 ? 'Special' : 'Normal')
                        id: item.JR_ID,                 
                        jrNumber: item.JR_Number,      
                        currentStatus: item.Current_Status,     
                        statusId: item.WorkType_ID,             
                        materials: item.Job_Description,
                    };
                });
                setJobs(mappedData);
            } else {
                setJobs([]);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            setFetchError(error.message || 'เกิดข้อผิดพลาดในการดึงข้อมูล');
            setJobs([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    const handleStartBidding = (id) => {
        navigate(`/auction/${id}`);
    };

    const handleStartApproval = (id) => {
        navigate(`/committee`);
    };

      const handleStartComplete = (id) => {
        navigate(`/completed/${id}`);
    };

    const handleFilterClick = (id) => {
        if (statusFilter === id) {
            setStatusFilter(null);
        } else {
            setStatusFilter(id);
        }
        setCurrentPage(1);
    };

    // --- Filter & Pagination Logic ---
    const filteredJobs = jobs.filter(job => {
        const matchesSearch =
            (job.jrNumber || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (job.materials || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (job.currentStatus || '').toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === null || job.statusId === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentJobs = filteredJobs.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);

    const goToNextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
    const goToPrevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

    // --- Helper Components ---

    // การ์ดแสดงผลรวม (Stats) - ปรับใหม่ให้สวยขึ้น
    const StatCard = ({ title, count, icon: Icon, colorClass, bgClass, onClick, isActive }) => (
        <div
            onClick={onClick}
            className={`
                relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden group
                ${isActive
                    ? `bg-gradient-to-br from-slate-800 to-slate-900 ring-2 ring-offset-2 ring-offset-slate-900 ${colorClass.replace('text-', 'ring-')} shadow-2xl shadow-blue-500/20 scale-[1.02]`
                    : 'bg-gradient-to-br from-slate-800 to-slate-850 border-slate-700/50 shadow-xl shadow-black/30 hover:shadow-2xl hover:shadow-black/40 hover:border-slate-600 hover:-translate-y-1'}
            `}
        >
            {/* Animated Background Gradient */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${bgClass} opacity-5`}></div>

            {/* Decorative Corner Element */}
            <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full blur-2xl transition-transform group-hover:scale-125 ${bgClass} opacity-20`}></div>

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex items-center gap-3 mb-6">
                    {/* Icon Box with Glow */}
                    <div className={`p-3 rounded-xl ${bgClass} ${colorClass} bg-opacity-15 shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110`}>
                        <Icon size={24} strokeWidth={2.5} />
                    </div>
                    <span className={`text-sm font-bold tracking-wide ${isActive ? 'text-slate-100' : 'text-slate-300'}`}>
                        {title}
                    </span>
                </div>
                <div className="flex items-end justify-between">
                    <div className="flex items-baseline gap-2">
                        <p className="text-5xl font-extrabold text-white tracking-tight">{count}</p>
                        <span className={`text-xs font-semibold mb-2 ${colorClass} opacity-70`}>รายการ</span>
                    </div>
                    {isActive && (
                        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></div>
                            <span className="text-[10px] font-semibold text-slate-300">Active</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Subtle Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
        </div>
    );

    // ป้ายสถานะ (Badge) - ปรับใหม่
    const StatusBadge = ({ status }) => {
        const config = {
            'Quotation': { color: 'text-blue-300 bg-blue-500/20 border-blue-400/30', icon: Clock, glow: 'shadow-blue-500/30' },
            'Bidding': { color: 'text-amber-300 bg-amber-500/20 border-amber-400/30', icon: FolderOpen, glow: 'shadow-amber-500/30' },
            'Approval': { color: 'text-orange-300 bg-orange-500/20 border-orange-400/30', icon: MoreHorizontal, glow: 'shadow-orange-500/30' },
            'Completed': { color: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/30', icon: CheckCircle, glow: 'shadow-emerald-500/30' },
        };

        const style = config[status] || { color: 'text-slate-400 bg-slate-700/50 border-slate-600', icon: FileText, glow: '' };
        const Icon = style.icon;

        return (
            <span className={`inline-flex items-center py-2 px-4 rounded-full text-xs font-bold border backdrop-blur-sm ${style.color} ${style.glow} shadow-lg transition-all hover:scale-105`}>
                <Icon size={14} className="mr-2" strokeWidth={2.5} /> {status}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 font-sans text-slate-200 py-10 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">

                {/* Header Section - Enhanced */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                    <div className="space-y-3">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="absolute inset-0 bg-blue-600 rounded-2xl blur-xl opacity-50"></div>
                                <div className="relative p-3 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl text-white shadow-2xl shadow-blue-900/50">
                                    <Database size={32} strokeWidth={2.5} />
                                </div>
                            </div>
                            <div>
                                <h1 className="text-4xl font-black text-white tracking-tight flex items-center gap-3">
                                    E-Bidding System
                                    <Sparkles size={24} className="text-blue-400 animate-pulse" />
                                </h1>
                                {/* <p className="text-slate-400 text-sm mt-1 flex items-center gap-2">
                                    <TrendingUp size={14} className="text-blue-400" />
                                    จัดการและติดตามสถานะงานสืบราคาอย่างมีประสิทธิภาพ
                                </p> */}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3 w-full md:w-auto">
                        <div className="relative w-full md:w-96 group">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 group-focus-within:text-blue-400 transition-colors z-10">
                                <Search size={20} strokeWidth={2.5} />
                            </span>
                            <input
                                type="text"
                                className="w-full py-3.5 pl-12 pr-5 rounded-2xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/30 text-sm text-slate-100 shadow-xl shadow-black/30 transition-all placeholder:text-slate-500 font-medium"
                                placeholder="🔍 ค้นหา JR Number, รายละเอียด หรือสถานะ..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-focus-within:opacity-100 transition-opacity blur-xl -z-10"></div>
                        </div>
                    </div>
                </div>

                {/* Dashboard Stats - Enhanced Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
                    <StatCard
                        title="Quotation"
                        count={jobs.filter(j => j.statusId === 1).length}
                        icon={Clock}
                        bgClass="bg-blue-500"
                        colorClass="text-blue-400"
                        onClick={() => handleFilterClick(1)}
                        isActive={statusFilter === 1}
                    />
                    <StatCard
                        title="Bidding"
                        count={jobs.filter(j => j.statusId === 2).length}
                        icon={FolderOpen}
                        bgClass="bg-amber-500"
                        colorClass="text-amber-400"
                        onClick={() => handleFilterClick(2)}
                        isActive={statusFilter === 2}
                    />
                    <StatCard
                        title="Approval"
                        count={jobs.filter(j => j.statusId === 3).length}
                        icon={MoreHorizontal}
                        bgClass="bg-orange-500"
                        colorClass="text-orange-400"
                        onClick={() => handleFilterClick(3)}
                        isActive={statusFilter === 3}
                    />
                    <StatCard
                        title="Completed"
                        count={jobs.filter(j => j.statusId === 4).length}
                        icon={CheckCircle}
                        bgClass="bg-emerald-500"
                        colorClass="text-emerald-400"
                        onClick={() => handleFilterClick(4)}
                        isActive={statusFilter === 4}
                    />
                </div>

                {/* Main Table - Enhanced */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl shadow-2xl shadow-black/40 border border-slate-700/50 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gradient-to-r from-slate-900/80 to-slate-800/80 backdrop-blur-sm border-b border-slate-700/50 text-xs uppercase tracking-wider text-slate-300 font-bold">
                                    <th className="py-6 px-6 w-20 text-center">#</th>
                                    <th className="py-6 px-6 w-48">JR Number</th>
                                    <th className="py-6 px-6">รายละเอียด / Materials</th>
                                    <th className="py-6 px-6 text-center w-40">สถานะ</th>
                                    <th className="py-6 px-6 text-center w-48">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700/50 text-sm">
                                {isLoading ? (
                                    <tr>
                                        <td colSpan="5" className="text-center py-16 text-slate-400">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="relative">
                                                    <div className="w-16 h-16 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin"></div>
                                                    <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-purple-500 rounded-full animate-spin animation-delay-150"></div>
                                                </div>
                                                <span className="text-sm font-semibold">กำลังโหลดข้อมูล...</span>
                                            </div>
                                        </td>
                                    </tr>
                                ) : fetchError ? (
                                    <tr>
                                        <td colSpan="5" className="text-center py-16">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="p-4 bg-red-500/10 rounded-2xl">
                                                    <AlertCircle size={48} className="text-red-400" />
                                                </div>
                                                <p className="text-red-400 font-semibold">เกิดข้อผิดพลาดในการดึงข้อมูล</p>
                                                <p className="text-slate-500 text-sm">{fetchError}</p>
                                                <button
                                                    onClick={fetchData}
                                                    className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors flex items-center gap-2"
                                                >
                                                    <RotateCcw size={14} /> ลองใหม่
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ) : currentJobs.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center py-20 text-slate-400">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="p-6 bg-slate-700/30 rounded-3xl">
                                                    <FileText size={64} className="text-slate-600" strokeWidth={1.5} />
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-lg font-bold text-slate-300">ไม่พบข้อมูล</p>
                                                    <p className="text-xs text-slate-500">ลองค้นหาด้วยคำอื่นหรือปรับเปลี่ยนตัวกรอง</p>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    currentJobs.map((job, index) => (
                                        <tr key={job.id} className="hover:bg-slate-700/30 transition-all duration-200 group">
                                            <td className="py-6 px-6 text-slate-400 text-center font-bold">
                                                <div className="w-8 h-8 rounded-lg bg-slate-700/50 flex items-center justify-center mx-auto group-hover:bg-blue-500/20 group-hover:text-blue-300 transition-all">
                                                    {indexOfFirstItem + index + 1}
                                                </div>
                                            </td>

                                            <td className="py-6 px-6 align-middle">
                                                <div className="font-bold text-slate-200 bg-gradient-to-r from-slate-700/50 to-slate-700/30 inline-block px-4 py-2 rounded-xl border border-slate-600/50 group-hover:border-blue-500/50 group-hover:text-blue-200 group-hover:shadow-lg group-hover:shadow-blue-500/20 transition-all">
                                                    {job.jrNumber}
                                                </div>
                                            </td>

                                            <td className="py-6 px-6 align-middle">
                                                <div className="text-slate-300 line-clamp-2 max-w-lg font-medium" title={job.materials}>
                                                    {job.materials || '-'}
                                                </div>
                                            </td>

                                            <td className="py-6 px-6 text-center align-middle">
                                                <StatusBadge status={job.currentStatus} />
                                            </td>

                                            <td className="py-6 px-6 text-center align-middle">
                                                <div className="flex justify-center">
                                                    {job.statusId === 1 ? (
                                                        <button
                                                            onClick={() => handleStartBidding(job.id)}
                                                            className={`flex items-center justify-center gap-2.5 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-xl transition-all hover:scale-105 hover:-translate-y-0.5 min-w-[140px] relative overflow-hidden group/btn
                                                                ${job.biddingType === 'Special'
                                                                    ? 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 shadow-purple-900/50'
                                                                    : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 shadow-blue-900/50'
                                                                }`}
                                                        >
                                                            <PlayCircle size={16} strokeWidth={2.5} className="relative z-10" />
                                                            <span className="relative z-10">{job.biddingType === 'Special' ? 'สืบราคา (พิเศษ)' : 'เริ่มสืบราคา'}</span>
                                                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                                                        </button>
                                                    ) : job.statusId === 2 ? (
                                                        <button
                                                            onClick={() => handleStartApproval(job.id)}
                                                            className="flex items-center justify-center gap-2.5 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-xl transition-all hover:scale-105 hover:-translate-y-0.5 min-w-[140px] relative overflow-hidden group/btn bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600 shadow-yellow-900/50"
                                                        >
                                                            <MoreHorizontal size={16} strokeWidth={2.5} className="relative z-10" />
                                                            <span className="relative z-10">เปิดซอง</span>
                                                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                                                        </button>
                                                    ) : job.statusId === 4 ? (
                                                    
                                                        <button
                                                            onClick={() => handleStartComplete(job.id)}
                                                            className="flex items-center justify-center gap-2.5 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-xl transition-all hover:scale-105 hover:-translate-y-0.5 min-w-[140px] relative overflow-hidden group/btn bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 shadow-emerald-900/50"
                                                        >
                                                           
                                                            <CheckCircle size={16} strokeWidth={2.5} className="relative z-10" />
                                                            <span className="relative z-10">เสร็จสิ้น</span>
                                                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                                                        </button>
                                                    ) : (
                                                        // === กรณีอื่นๆ: ป้ายรอดำเนินการ ===
                                                        <div className="text-slate-600 text-xs font-semibold px-4 py-2 bg-slate-700/30 rounded-lg border border-slate-700/50">
                                                            รอดำเนินการ
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination - Enhanced */}
                    <div className="p-5 border-t border-slate-700/50 bg-gradient-to-r from-slate-900/50 to-slate-800/50 backdrop-blur-sm text-slate-300 text-xs flex flex-col sm:flex-row justify-between items-center gap-4">
                        <span className="font-bold text-sm flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                            แสดง <span className="text-blue-400">{filteredJobs.length > 0 ? indexOfFirstItem + 1 : 0}</span> ถึง <span className="text-blue-400">{Math.min(indexOfLastItem, filteredJobs.length)}</span> จากทั้งหมด <span className="text-blue-400">{filteredJobs.length}</span> รายการ
                        </span>

                        <div className="flex items-center gap-3 bg-slate-900/80 backdrop-blur-sm p-2 rounded-xl border border-slate-700/50 shadow-xl">
                            <button
                                onClick={goToPrevPage}
                                disabled={currentPage === 1}
                                className="p-2.5 rounded-lg hover:bg-blue-500/20 text-slate-300 hover:text-blue-300 disabled:opacity-30 disabled:hover:bg-transparent transition-all disabled:cursor-not-allowed"
                            >
                                <ChevronLeft size={18} strokeWidth={2.5} />
                            </button>
                            <div className="px-5 py-2 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg font-bold text-white shadow-lg shadow-blue-900/50">
                                {currentPage} / {totalPages || 1}
                            </div>
                            <button
                                onClick={goToNextPage}
                                disabled={currentPage === totalPages || totalPages === 0}
                                className="p-2.5 rounded-lg hover:bg-blue-500/20 text-slate-300 hover:text-blue-300 disabled:opacity-30 disabled:hover:bg-transparent transition-all disabled:cursor-not-allowed"
                            >
                                <ChevronRight size={18} strokeWidth={2.5} />
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Home;