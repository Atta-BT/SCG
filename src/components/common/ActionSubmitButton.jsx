// components/common/ActionSubmitButton.js
import React from 'react';

const ActionSubmitButton = ({ onClick, disabled, label = "ตรวจสอบข้อมูล", color = "blue" }) => {
  // Map สีให้ Dynamic
  const colorClasses = {
    blue: 'bg-blue-600 hover:bg-blue-700',
    red: 'bg-red-700 hover:bg-red-800',
    gray: 'bg-gray-300 text-gray-500 cursor-not-allowed'
  };

  const activeClass = disabled ? colorClasses.gray : `${colorClasses[color]} text-white shadow-md cursor-pointer`;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full font-bold py-3 rounded-lg transition-all flex justify-center items-center gap-2 ${activeClass}`}
    >
      {label}
    </button>
  );
};

export default ActionSubmitButton;