import React from 'react';
import { documentSets } from '../../data/documentData';

const JobDetailsCard = ({ data, onOpenModal }) => {

    // ฟังก์ชันจัดรูปแบบเงิน
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('th-TH', {
            style: 'currency', currency: 'THB', minimumFractionDigits: 2
        }).format(amount).replace('฿', '') + ' บาท';
    };

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xl shadow-slate-200/50">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 border-b border-slate-100 pb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 tracking-tight">รายละเอียดงาน</h1>
                    <p className="text-slate-400 text-sm mt-1">ตรวจสอบข้อมูลและเอกสารประกอบการเสนอราคา</p>
                </div>
                {data.method === 'urgent' ? (
                    <div className="flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-full border border-red-100 shadow-sm">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                        <span className="text-sm font-bold tracking-wide">งานเร่งด่วน ({data.urgentType})</span>
                    </div>
                ) : (
                    <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full border border-emerald-100 shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span className="text-sm font-bold tracking-wide">วิธีปกติ</span>
                    </div>
                )}
            </div>

            {/* Info Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex items-center gap-4 hover:border-blue-200 transition-colors">
                    <div className="p-3 bg-white rounded-lg shadow-sm text-blue-500 border border-slate-100">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" /></svg>
                    </div>
                    <div>
                        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">เลขใบงาน (JR)</p>
                        <p className="text-xl font-bold text-slate-800">{data.jrNumber}</p>
                    </div>
                </div>
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex items-center gap-4 hover:border-green-200 transition-colors">
                    <div className="p-3 bg-white rounded-lg shadow-sm text-green-500 border border-slate-100">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">ราคากลาง</p>
                        <p className="text-xl font-bold text-slate-800">{formatCurrency(data.medianPrice)}</p>
                    </div>
                </div>
            </div>

            {/* Buttons */}
            <div className="space-y-4">
                <p className="text-slate-400 font-medium text-center text-base uppercase tracking-widest mb-4">เอกสารประกอบการพิจารณา</p>
                <div className="flex gap-4">
                    <button onClick={() => onOpenModal('materials')} className="group flex-1 bg-gradient-to-br from-blue-600 to-blue-700 hover:to-blue-600 text-white py-4 px-4 rounded-xl shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex justify-center items-center gap-3">
                        <div className="bg-white/20 p-1.5 rounded-lg group-hover:bg-white/30 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                        </div>
                        <span className="font-semibold text-lg">รายการวัสดุ</span>
                    </button>
                    <button onClick={() => onOpenModal('labor')} className="group flex-1 bg-gradient-to-br from-indigo-600 to-indigo-700 hover:to-indigo-600 text-white py-4 px-4 rounded-xl shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex justify-center items-center gap-3">
                        <div className="bg-white/20 p-1.5 rounded-lg group-hover:bg-white/30 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                        </div>
                        <span className="font-semibold text-lg">ค่าแรงงาน</span>
                    </button>
                </div>
                
                {/* ✨ คืนค่าปุ่มเดิมตรงนี้ */}
                <button onClick={() => onOpenModal('files')} className="w-full group bg-gray-300 border-2 border-slate-100 hover:border-blue-400 text-slate-600 hover:text-blue-600 py-4 px-4 rounded-xl flex justify-center items-center gap-2 transition-all duration-200 hover:bg-blue-50/50">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    <span className="font-semibold text-lg">ตรวจสอบไฟล์เอกสารที่ส่งให้ผู้รับเหมา</span>
                </button>
            </div>
        </div>
    );
};

export default JobDetailsCard;