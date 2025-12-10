// components/common/FormCard.js
import React from 'react';

const FormCard = ({ title, children, className = "", icon }) => {
  return (
    <div className={`bg-gradient-to-br from-slate-800 to-slate-850 border border-slate-700/50 border border-slate-200 rounded-xl p-6 shadow-sm ${className}`}>
      {title && (
        <div className="flex items-center gap-2 font-bold text-slate-700 mb-4 border-b pb-2">
            {icon && <span>{icon}</span>}
            <h3>{title}</h3>
        </div>
      )}
      {children}
    </div>
  );
};

export default FormCard;