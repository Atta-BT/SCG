import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import { sendVerifyEmail } from "../components/committee/sendEmail";
import Header from "../components/committee/Header";
import Stepper from "../components/committee/Stepper";
import CommitteeSelector from "../components/committee/CommitteeSelector";
import WorkModeBadge from "../components/committee/WorkModeBadge";
import ValidationAlert from "../components/committee/ValidationAlert";
import CommitteeInfoBox from "../components/committee/CommitteeInfoBox";
import Button from "../components/committee/Button";
import getCommitteeConfig from "../components/committee/CommitteeConfig";

export default function CommitteePage() {
  const navigate = useNavigate();
  const backendData = {
    mode: "urgent",
    amount: 222,
  };

  const config = getCommitteeConfig(backendData);

  const [selected, setSelected] = useState({
    manager: "นาย A เจ้าของงาน",
  });

  const [touchedSubmit, setTouchedSubmit] = useState(false);

  const committeeEmails = {
    manager: {
      role: "ผู้จัดการเจ้าของงาน",
      name: "นาย A",
      email: "a@gmail.com",
    },
    unitManager: {
      role: "ผู้จัดการต้นสังกัด",
      name: "นาย B",
      email: "b@gmail.com",
    },
    engineer: {
      role: "วิศวกร",
      name: "นาย C",
      email: "c@gmail.com",
    },
    service: {
      role: "บริการจ้างเหมา",
      name: "นาย D",
      email: "d@gmail.com",
    },
    purchasing: {
      role: "พัสดุ",
      name: "นาย E",
      email: "e@gmail.com",
    },
  };

  function generateOTP() {
    return Math.floor(10000 + Math.random() * 90000).toString(); // 5 หลัก
  }

  const handleUpdate = (key, value) => {
    setSelected((prev) => ({ ...prev, [key]: value }));
  };

  // -------------------------
  // ✅ Validation Logic
  // -------------------------
  const requiredFields = config.roles
    .filter((role) => role.required)
    .map((role) => role.key);

  const missing = requiredFields.filter((key) => !selected[key]);
  const hasError = missing.length > 0;

  return (
    <div>
      <Stepper activeStep={1} />
      <Header />

      <WorkModeBadge mode={config.mode} amount={config.amount} />
      <CommitteeInfoBox />
      <ValidationAlert show={touchedSubmit && hasError} />

      <CommitteeSelector
        config={config}
        selected={selected}
        onChange={handleUpdate}
      />

      {/* ปุ่มควบคุม */}
      <div className="max-w-6xl mx-auto flex justify-between px-4 mt-10 mb-20">
        {/* 🔙 Back */}
        <div onClick={() => navigate(-1)}>
          <Button type="back" />
        </div>
    
        <button
          onClick={async () => {
            setTouchedSubmit(true);
            if (hasError) return;

            const otp = generateOTP();

            try {
              for (const roleKey of Object.keys(committeeEmails)) {
                const person = committeeEmails[roleKey];

                await sendVerifyEmail({
                  toEmail: person.email,
                  toName: person.name,
                  otp,
                  role: person.role || roleKey,
                });
              }

              alert("ส่งอีเมลยืนยันให้กรรมการทุกคนแล้ว!");
              // TODO: navigate ไปหน้าถัดไป (เช่น summary หรือ verify page)
              // navigate("/committee/verify");
            } catch (err) {
              console.error("ส่งเมลไม่สำเร็จ", err);
              alert("เกิดข้อผิดพลาดในการส่งอีเมล!");
            }
          }}
          className={`
            px-6 py-3 rounded-xl text-white transition-all
            ${
              touchedSubmit && hasError
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }
          `}
        >
          ยืนยัน →
        </button>
      </div>
    </div>
  );
}