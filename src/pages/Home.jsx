import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, User, FileText, Eye, Printer, PlayCircle, FolderOpen, ArrowRight, MoreHorizontal, Clock, CheckCircle } from 'lucide-react';

// Import ข้อมูลที่คุณมีอยู่แล้ว
import { jobData } from '../data/mockData';

const Home = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    // --- Helper: จัดการสถานะ ---
    const getMockStatus = (id) => {
        // ณ ตอนนี้ ข้อมูลทั้งหมดคือการสืบราคา (ยังไม่ได้เริ่มดำเนินการใดๆ)
        return 'รอสืบราคา';
    };

    const getJobName = (job) => {
        const materialList = job.materials ? job.materials.join(', ') : '';
        return `${job.category}: ${materialList}`;
    };

    const handleActionClick = (id) => {
        navigate(`/auction/${id}`);
    };

    // --- Component: Badge แสดงสถานะ ---
    const StatusBadge = ({ status }) => {
        // กำหนดสีตามสถานะ (เผื่ออนาคตข้อมูลเปลี่ยน สถานะจะเปลี่ยนสีตามอัตโนมัติ)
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

    // --- Component: ปุ่มดำเนินการ (Action Button) ---
    const ActionButton = ({ id, status }) => {
        switch (status) {
            case 'รอสืบราคา':
                return (
                    <button onClick={() => handleActionClick(id)} className="group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-xs shadow-md shadow-blue-200 hover:shadow-lg transition-all w-full md:w-auto min-w-[130px]">
                        <PlayCircle size={16} />
                        <span>เริ่มการสืบราคา</span>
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

                {/* --- Header Section --- */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">รายการงานประมูล</h1>
                        <p className="text-slate-500 text-sm mt-1">รายการงานทั้งหมดที่รอการดำเนินการสืบราคา</p>
                    </div>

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
                </div>

                {/* --- Stats Cards (สรุปภาพรวม) --- */}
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
                            <p className="text-3xl font-bold text-slate-800">{jobData.length}</p>
                        </div>
                    </div>

                    {/* Card อื่นๆ แสดงเป็น 0 หรือ Placeholder ไปก่อน */}
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 opacity-60">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><FolderOpen size={20} /></div>
                            <span className="text-sm font-semibold text-slate-500">รอประกวดราคา</span>
                        </div>
                        <p className="text-3xl font-bold text-slate-800">0</p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 opacity-60">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><MoreHorizontal size={20} /></div>
                            <span className="text-sm font-semibold text-slate-500">รออนุมัติ</span>
                        </div>
                        <p className="text-3xl font-bold text-slate-800">0</p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 opacity-60">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><CheckCircle size={20} /></div>
                            <span className="text-sm font-semibold text-slate-500">เสร็จสิ้น</span>
                        </div>
                        <p className="text-3xl font-bold text-slate-800">0</p>
                    </div>
                </div>

                {/* --- Main Table --- */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/80 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                                    <th className="py-5 px-6 font-semibold w-16 text-center">#</th>
                                    <th className="py-5 px-4 font-semibold w-40">เลขที่ JR</th>
                                    <th className="py-5 px-4 font-semibold">รายละเอียดงาน</th>
                                    <th className="py-5 px-4 font-semibold text-right w-36">งบประมาณ</th>
                                    <th className="py-5 px-4 font-semibold text-center w-36">สถานะ</th>
                                    <th className="py-5 px-6 font-semibold text-center w-48">การดำเนินการ</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm">
                                {jobData
                                    .filter(job =>
                                        job.jrNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                        getJobName(job).toLowerCase().includes(searchTerm.toLowerCase())
                                    )
                                    .map((job, index) => {
                                        const status = getMockStatus(job.id);
                                        return (
                                            <tr key={job.id} className="hover:bg-blue-50/30 transition-colors group">
                                                <td className="py-6 px-6 text-slate-400 text-center font-medium">{index + 1}</td>

                                                {/* JR Number & Badges */}
                                                <td className="py-6 px-4 align-top">
                                                    <div className="font-bold text-slate-700 mb-2">{job.jrNumber}</div>
                                                    {job.method === 'urgent' && (
                                                        <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-100">
                                                            ด่วน {job.urgentType ? `• ${job.urgentType}` : ''}
                                                        </span>
                                                    )}
                                                </td>

                                                {/* Job Detail */}
                                                <td className="py-6 px-4 align-top">
                                                    <div className="text-slate-800 font-medium text-[15px] mb-1 group-hover:text-blue-600 transition-colors cursor-pointer">
                                                        {getJobName(job)}
                                                    </div>
                                                    {/* <div className="flex flex-wrap gap-2 mt-2">
                                                        {job.fixedVendorId ? (
                                                            <div className="inline-flex items-center gap-1 text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                                                                <User size={10} />
                                                                <span>ระบุผู้รับเหมา: <span className="font-medium text-slate-700">{job.fixedVendorId}</span></span>
                                                            </div>
                                                        ) : (
                                                            <div className="inline-flex items-center gap-1 text-[11px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                                                                <User size={10} /> ไม่ระบุเจ้า
                                                            </div>
                                                        )}
                                                    </div> */}
                                                </td>

                                                {/* Price */}
                                                <td className="py-6 px-4 text-right align-top">
                                                    <span className="font-mono text-slate-600 bg-slate-100 px-2 py-1 rounded text-xs font-semibold">
                                                        {job.medianPrice.toLocaleString()}
                                                    </span>
                                                </td>

                                                {/* Status */}
                                                <td className="py-6 px-4 text-center align-top pt-6">
                                                    <StatusBadge status={status} />
                                                </td>

                                                {/* Actions */}
                                                <td className="py-6 px-6 text-center align-top pt-5">
                                                    <div className="flex justify-center">
                                                        <ActionButton id={job.id} status={status} />
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="p-4 border-t border-slate-200 bg-slate-50 text-slate-500 text-xs flex justify-between items-center">
                        <span className="font-medium">แสดงทั้งหมด {jobData.length} รายการ</span>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-50 font-medium transition-colors" disabled>ย้อนกลับ</button>
                            <button className="px-4 py-2 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-50 font-medium transition-colors" disabled>ถัดไป</button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Home;