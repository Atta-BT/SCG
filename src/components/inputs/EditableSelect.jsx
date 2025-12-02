// components/inputs/EditableSelect.js
import React, { useState } from 'react';

const EditableSelect = ({ label, value, onChange, options, placeholder, required = false }) => {
    const [showList, setShowList] = useState(false);

    return (
        <div className="relative">
            {label && (
                <label className="block text-sm font-medium text-slate-700 mb-1">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}
            
            <div className="relative">
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onFocus={() => setShowList(true)}
                    onBlur={() => setTimeout(() => setShowList(false), 200)}
                    className="w-full border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border pr-10"
                    placeholder={placeholder}
                    autoComplete="off"
                />
                
                {/* ลูกศร */}
                <div className={`absolute right-3 top-2.5 text-gray-400 pointer-events-none transition-transform ${showList ? 'rotate-180' : ''}`}>
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </div>

                {/* Dropdown List */}
                {showList && options && options.length > 0 && (
                    <div className="absolute z-10 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto animate-fade-in-down custom-scrollbar w-full">
                        {options.map((option, index) => (
                            <div 
                                key={index}
                                onMouseDown={() => { 
                                    onChange(option); // ส่งค่ากลับไป
                                    setShowList(false);
                                }}
                                className="px-4 py-3 hover:bg-blue-50 cursor-pointer text-sm text-slate-700 border-b border-gray-50 last:border-none"
                            >
                                {option}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default EditableSelect;