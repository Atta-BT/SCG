import React from 'react';
import { File, FileText, Sparkles, CheckCircle, Hash, DollarSign,Package, Users, AlertCircle} from 'lucide-react';

const JobDetailsCard = ({ data, onOpenModal }) => {

    // ฟังก์ชันจัดรูปแบบเงิน
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('th-TH', {
            style: 'currency', currency: 'THB', minimumFractionDigits: 2
        }).format(amount).replace('฿', '') + ' บาท';
    };

        return (
        <div className="bg-gradient-to-br from-slate-800 to-slate-850 border border-slate-700/50 rounded-3xl p-8 shadow-2xl shadow-black/40 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>

            {/* Content */}
            <div className="relative z-10">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 border-b border-slate-700/50 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2.5 bg-blue-500/20 rounded-xl">
                                <FileText size={24} className="text-blue-400" strokeWidth={2.5} />
                            </div>
                            <h1 className="text-3xl font-black text-white tracking-tight">รายละเอียดงาน</h1>
                        </div>
                        <p className="text-slate-400 text-sm ml-12 flex items-center gap-2">
                            <Sparkles size={14} className="text-blue-400" />
                            ตรวจสอบข้อมูลและเอกสารประกอบการเสนอราคา
                        </p>
                    </div>
                    
                    {data.method === 'urgent' ? (
                        <div className="flex items-center gap-3 bg-gradient-to-r from-red-500/20 to-red-600/20 backdrop-blur-sm text-red-300 px-5 py-3 rounded-2xl border border-red-500/30 shadow-xl shadow-red-900/30">
                            <span className="relative flex h-4 w-4">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
                            </span>
                            <Zap size={18} className="text-red-400" />
                            <span className="text-sm font-black tracking-wide">งานเร่งด่วน ({data.urgentType})</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 backdrop-blur-sm text-emerald-300 px-5 py-3 rounded-2xl border border-emerald-500/30 shadow-xl shadow-emerald-900/30">
                            <CheckCircle size={18} className="text-emerald-400" />
                            <span className="text-sm font-black tracking-wide"></span>
                        </div>
                    )}
                </div>

                {/* Info Blocks */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                    {/* JR Number Card */}
                    <div className="group relative bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/20 hover:-translate-y-1 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative flex items-center gap-4">
                            <div className="p-3 bg-blue-500/20 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                                <Hash size={28} className="text-blue-400" strokeWidth={2.5} />
                            </div>
                            <div className="flex-1">
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">เลขใบงาน (JR)</p>
                                <p className="text-2xl font-black text-white">{data.jrNumber || 'N/A'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Median Price Card */}
                    <div className="group relative bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-900/20 hover:-translate-y-1 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative flex items-center gap-4">
                            <div className="p-3 bg-emerald-500/20 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                                <DollarSign size={28} className="text-emerald-400" strokeWidth={2.5} />
                            </div>
                            <div className="flex-1">
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">ราคากลาง</p>
                                <p className="text-2xl font-black text-white">{formatCurrency(data.medianPrice || 0)}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section Title */}
                <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-700/50"></div>
                    </div>
                    <div className="relative flex justify-center">
                        <span className="bg-slate-800 px-4 py-2 text-slate-300 font-bold text-sm uppercase tracking-widest rounded-full border border-slate-700/50">
                            เอกสารประกอบการพิจารณา
                        </span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-4">
                    {/* Main Buttons Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Materials Button */}
                        <button 
                            onClick={() => onOpenModal('materials')} 
                            className="group relative bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white py-6 px-6 rounded-2xl shadow-2xl shadow-blue-900/50 hover:shadow-blue-900/70 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <div className="relative flex items-center justify-center gap-4">
                                <div className="p-3 bg-white/20 rounded-xl group-hover:scale-110 transition-transform">
                                    <Package size={24} className="text-white" strokeWidth={2.5} />
                                </div>
                                <span className="font-black text-lg">รายการวัสดุ</span>
                            </div>
                            <div className="absolute top-2 right-2 w-2 h-2 bg-white/50 rounded-full animate-pulse"></div>
                        </button>

                        {/* Labor Button */}
                        <button 
                            onClick={() => onOpenModal('labor')} 
                            className="group relative bg-gradient-to-br from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white py-6 px-6 rounded-2xl shadow-2xl shadow-indigo-900/50 hover:shadow-indigo-900/70 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <div className="relative flex items-center justify-center gap-4">
                                <div className="p-3 bg-white/20 rounded-xl group-hover:scale-110 transition-transform">
                                    <Users size={24} className="text-white" strokeWidth={2.5} />
                                </div>
                                <span className="font-black text-lg">ค่าแรงงาน</span>
                            </div>
                            <div className="absolute top-2 right-2 w-2 h-2 bg-white/50 rounded-full animate-pulse"></div>
                        </button>
                    </div>
                    
                    {/* Files Button */}
                    <button 
                        onClick={() => onOpenModal('files')} 
                        className="w-full group relative bg-slate-900/50 backdrop-blur-sm border-2 border-slate-700/50 hover:border-purple-500/50 text-slate-300 hover:text-purple-300 py-5 px-6 rounded-2xl flex justify-center items-center gap-3 transition-all duration-300 hover:bg-slate-800/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/30 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative flex items-center gap-3">
                            <div className="p-2 bg-purple-500/20 rounded-lg group-hover:scale-110 transition-transform">
                                <File size={20} className="text-purple-400" strokeWidth={2.5} />
                            </div>
                            <span className="font-bold text-base">ตรวจสอบไฟล์เอกสารที่ส่งให้ผู้รับเหมา</span>
                        </div>
                        <div className="absolute inset-0 border-2 border-purple-500/0 group-hover:border-purple-500/30 rounded-2xl transition-all duration-300"></div>
                    </button>
                </div>

                {/* Info Banner */}
                <div className="mt-6 bg-blue-500/10 backdrop-blur-sm border border-blue-500/30 rounded-xl p-4 flex gap-3">
                    <AlertCircle size={20} className="text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-blue-200 text-sm">
                        <span className="font-bold">คำแนะนำ:</span> กรุณาตรวจสอบรายละเอียดทั้งหมดก่อนดำเนินการส่งเอกสารให้ผู้รับเหมา
                    </p>
                </div>
            </div>
        </div>
    );
};

export default JobDetailsCard;