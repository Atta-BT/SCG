import React from 'react';

const BoqDocumentPreview = ({ data, materials, labor, onClose }) => {
    
    // ฟังก์ชันรวมยอดเงิน
    const calculateTotal = (items, key) => items.reduce((sum, item) => sum + (item[key] || 0), 0);
    const materialTotal = calculateTotal(materials, 'price'); // สมมติ price คือราคารวมต่อรายการแล้ว
    const laborTotal = calculateTotal(labor, 'amount');
    const grandTotal = materialTotal + laborTotal;

    const currentDate = new Date().toLocaleDateString('th-TH', {
        year: 'numeric', month: 'long', day: 'numeric'
    });

    return (
        <div className="fixed inset-0 z-50 flex flex-col bg-gray-900/95 backdrop-blur-sm animate-fade-in-up">
            
            {/* --- 1. Top Toolbar (เลียนแบบ PDF Viewer) --- */}
            <div className="flex justify-between items-center px-4 py-3 bg-gray-800 text-gray-200 shadow-md border-b border-gray-700">
                <div className="flex items-center gap-3">
                    <div className="bg-red-500 p-1.5 rounded">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-white">BOQ_Document_{data.jrNumber}.pdf</h3>
                        <p className="text-xs text-gray-400">Preview Mode</p>
                    </div>
                </div>

                {/* Fake Pagination Controls */}
                <div className="hidden md:flex items-center bg-gray-700 rounded-lg px-2 py-1 gap-2 text-sm">
                    <button className="hover:bg-gray-600 p-1 rounded"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button>
                    <span className="px-2">1 / 1</span>
                    <button className="hover:bg-gray-600 p-1 rounded"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></button>
                </div>

                <div className="flex items-center gap-3">
                    {/* ปุ่ม Print จำลอง */}
                    <button onClick={() => window.print()} className="p-2 hover:bg-gray-700 rounded-full text-gray-300 transition-colors" title="Print">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                    </button>
                    {/* ปุ่ม Close */}
                    <button 
                        onClick={onClose}
                        className="px-4 py-1.5 bg-white text-gray-800 font-bold text-sm rounded hover:bg-gray-200 transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>

            {/* --- 2. Document Area (พื้นที่แสดงกระดาษ) --- */}
            <div className="flex-1 overflow-y-auto bg-gray-500/50 p-8 flex justify-center custom-scrollbar">
                
                {/* นี่คือกระดาษ A4 จำลอง (ขนาด A4 คือ 210mm x 297mm) */}
                <div className="bg-white w-[210mm] min-h-[297mm] shadow-2xl p-[20mm] text-slate-800 relative animate-scale-up">
                    
                    {/* หัวกระดาษ */}
                    <div className="flex justify-between items-start border-b-2 border-slate-800 pb-4 mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-800 mb-1">ใบเสนอราคา (BOQ)</h1>
                            <p className="text-sm text-slate-500">เอกสารแสดงรายการวัสดุและค่าแรงงาน</p>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-lg">JR: {data.jrNumber}</p>
                            <p className="text-sm text-slate-500">วันที่: {currentDate}</p>
                        </div>
                    </div>

                    {/* เนื้อหา: รายการวัสดุ */}
                    <div className="mb-8">
                        <h2 className="text-lg font-bold mb-3 border-l-4 border-blue-600 pl-3">1. รายการวัสดุ (Materials)</h2>
                        <table className="w-full text-sm text-left border border-slate-300">
                            <thead className="bg-slate-100 text-slate-700 font-semibold">
                                <tr>
                                    <th className="p-2 border border-slate-300 w-12 text-center">#</th>
                                    <th className="p-2 border border-slate-300">รายการ</th>
                                    <th className="p-2 border border-slate-300 text-right w-24">จำนวน</th>
                                    <th className="p-2 border border-slate-300 text-right w-32">ราคา (บาท)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {materials.length > 0 ? materials.map((item, index) => (
                                    <tr key={item.id}>
                                        <td className="p-2 border border-slate-300 text-center">{index + 1}</td>
                                        <td className="p-2 border border-slate-300">{item.name}</td>
                                        <td className="p-2 border border-slate-300 text-right">{item.qty} {item.unit}</td>
                                        <td className="p-2 border border-slate-300 text-right">{item.price.toLocaleString()}</td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan="4" className="p-4 text-center text-slate-400 italic">ไม่มีรายการวัสดุ</td></tr>
                                )}
                                <tr className="bg-blue-50 font-bold">
                                    <td colSpan="3" className="p-2 border border-slate-300 text-right">รวมค่าวัสดุ</td>
                                    <td className="p-2 border border-slate-300 text-right">{materialTotal.toLocaleString()}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* เนื้อหา: ค่าแรง */}
                    <div className="mb-8">
                        <h2 className="text-lg font-bold mb-3 border-l-4 border-indigo-600 pl-3">2. ค่าแรงงาน (Labor)</h2>
                        <table className="w-full text-sm text-left border border-slate-300">
                            <thead className="bg-slate-100 text-slate-700 font-semibold">
                                <tr>
                                    <th className="p-2 border border-slate-300 w-12 text-center">#</th>
                                    <th className="p-2 border border-slate-300">รายละเอียดการทำงาน</th>
                                    <th className="p-2 border border-slate-300 text-right w-32">จำนวนเงิน (บาท)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {labor.length > 0 ? labor.map((item, index) => (
                                    <tr key={item.id}>
                                        <td className="p-2 border border-slate-300 text-center">{index + 1}</td>
                                        <td className="p-2 border border-slate-300">{item.description}</td>
                                        <td className="p-2 border border-slate-300 text-right">{item.amount.toLocaleString()}</td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan="3" className="p-4 text-center text-slate-400 italic">ไม่มีรายการค่าแรง</td></tr>
                                )}
                                <tr className="bg-indigo-50 font-bold">
                                    <td colSpan="2" className="p-2 border border-slate-300 text-right">รวมค่าแรง</td>
                                    <td className="p-2 border border-slate-300 text-right">{laborTotal.toLocaleString()}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* สรุปยอดรวม */}
                    <div className="mt-8 border-t-2 border-slate-800 pt-4">
                        <div className="flex justify-between items-center text-xl font-bold text-slate-900">
                            <span>ยอดรวมทั้งสิ้น (Total Estimate)</span>
                            <span>{grandTotal.toLocaleString()} บาท</span>
                        </div>
                    </div>

                    {/* Footer ลายเซ็น */}
                    <div className="absolute bottom-[20mm] left-[20mm] right-[20mm] flex justify-between text-center mt-20">
                        <div>
                            <div className="border-b border-slate-400 w-40 mb-2"></div>
                            <p className="text-sm">ผู้จัดทำเอกสาร</p>
                        </div>
                        <div>
                            <div className="border-b border-slate-400 w-40 mb-2"></div>
                            <p className="text-sm">ผู้อนุมัติ</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default BoqDocumentPreview;