import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle, 
  Printer, 
  Building2, 
  FileText,
  Mail,
  FileSignature
} from 'lucide-react';

export default function CompletedPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobData = async () => {
      try {
        setLoading(true);
        // URL ของคุณ (ตรวจสอบ Path ให้ถูกต้อง)
        const response = await fetch(`http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend/src/routes/api.php?completed=true&id=${id}`);

        if (!response.ok) {
          throw new Error('ไม่พบข้อมูลงานประมูล หรือ เกิดข้อผิดพลาดที่ระบบ');
        }

        const result = await response.json();

        // ✅ แก้ไขตรงนี้: ใช้ชื่อ Key ตามที่ PHP ส่งมา (jobId, jobName, finalPrice...)
        const formattedData = {
          jobId: result.jobId,           // รับค่าจาก "jobId"
          jobName: result.jobName,       // รับค่าจาก "jobName"
          materials: result.materials || "-",   // รับค่าจาก "materials"
          reason: result.reason || "-",  // รับค่าจาก "reason"
          startDate: result.startDate,   // รับค่าจาก "startDate"
          endDate: result.endDate,       // รับค่าจาก "endDate"
          finalPrice: parseFloat(result.finalPrice) || 0,
          currency: "THB",
          winner: {
            name: result.winner?.name || "ไม่ระบุชื่อผู้ชนะ", 
            email: result.winner?.email || "-"
          }
        };

        setData(formattedData);
        setError(null);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchJobData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="animate-pulse text-emerald-400">กำลังดึงข้อมูล...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="text-center space-y-4">
            <div className="text-red-500 font-bold text-xl">เกิดข้อผิดพลาด</div>
            <p className="text-slate-400">{error}</p>
            <button onClick={() => navigate(-1)} className="text-blue-400 hover:underline">ย้อนกลับ</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 p-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* --- Header --- */}
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            ย้อนกลับ
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium border border-slate-700">
             <Printer size={16} /> พิมพ์ใบสรุป
          </button>
        </div>

        {/* --- Main Status Card --- */}
        <div className="bg-gradient-to-r from-emerald-900/40 to-slate-800 border border-emerald-500/30 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden group">
           <div className="flex items-center gap-6 z-10">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/50 shadow-lg relative">
                <CheckCircle size={32} className="text-emerald-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white mb-1">Job ID: {data.jobName}</h1>
                <p className="text-emerald-400 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  สถานะ: จบงาน (Completed)
                </p>
              </div>
           </div>

           <div className="text-right z-10 bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm min-w-[200px]">
              <p className="text-slate-400 text-sm mb-1">ราคาปิดประมูลสุทธิ</p>
              <p className="text-3xl font-bold text-emerald-400">
                {data.finalPrice.toLocaleString()} <span className="text-lg text-slate-500">{data.currency}</span>
              </p>
           </div>
        </div>

        {/* --- Grid Layout --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Left Column: Job Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <FileText size={20} className="text-blue-400" /> รายละเอียดงาน
              </h2>
              
              <div className="grid grid-cols-2 gap-y-4 text-sm mb-6">
                <div className="text-slate-400">รายละเอียด / Materials </div>
                <div className="font-medium text-white">{data.materials}</div>
                
                <div className="text-slate-400">วันที่เริ่มงาน</div>
                <div className="font-medium text-white">{data.startDate || "-"}</div>
                
                <div className="text-slate-400">วันที่จบงาน</div>
                <div className="font-medium text-white">{data.endDate || "-"}</div>
              </div>

              {/* ส่วนแสดง Reason */}
              <div className="pt-6 border-t border-slate-700">
                <h3 className="text-slate-400 text-sm mb-3 flex items-center gap-2">
                   <FileSignature size={16} /> หมายเหตุ / ผลการพิจารณา
                </h3>
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50 text-slate-300 text-sm leading-relaxed">
                   {data.reason && data.reason !== "" ? data.reason : "ไม่มีข้อมูลเพิ่มเติม"}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Winner Info */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 h-full">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Building2 size={20} className="text-amber-400" /> ผู้ชนะการประมูล
              </h2>
              
              <div className="flex flex-col items-center text-center mb-6 pt-4">
                <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mb-4 border-2 border-slate-600">
                  <Building2 size={32} className="text-slate-400" />
                </div>
                <h3 className="text-lg font-bold text-white px-2 break-words w-full">
                    {data.winner.name}
                </h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg border border-slate-700/50">
                  <Mail size={16} className="text-slate-400 flex-shrink-0" />
                  <div className="text-sm overflow-hidden">
                    <p className="text-slate-500 text-xs">อีเมล</p>
                    <p className="text-slate-200 truncate">{data.winner.email}</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}