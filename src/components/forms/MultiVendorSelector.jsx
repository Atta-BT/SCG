import React from 'react';

const MultiVendorSelector = ({
    currentJobCategory,
    filteredVendorList,
    selectedVendors,
    exclusionReasons,
    setExclusionReasons,
    handleToggleVendor,
    handleSelectAllToggle
}) => {
    
    // คำนวณสถานะปุ่ม Select All
    const isAllSelected = filteredVendorList.length > 0 && selectedVendors.length === filteredVendorList.length;

    return (
        <div>
            {/* Header: ชื่อหมวดหมู่ และปุ่มเลือกทั้งหมด */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3 border-b border-gray-100 pb-4">
                <h3 className="font-bold text-slate-700 whitespace-nowrap flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    วิชาชีพ: <span className="text-blue-600 text-lg">{currentJobCategory}</span>
                </h3>
                <button 
                    type="button"
                    onClick={handleSelectAllToggle} 
                    className="text-sm text-blue-600 hover:text-blue-800 underline transition-colors"
                >
                    {isAllSelected ? 'ยกเลิกทั้งหมด' : 'เลือกทั้งหมด'}
                </button>
            </div>

            {/* Vendor List Container */}
            <div className="grid grid-cols-1 gap-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredVendorList.length === 0 ? (
                    <div className="text-center py-8 text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
                        ไม่พบรายชื่อในหมวดหมู่นี้
                    </div>
                ) : (
                    filteredVendorList.map((vendor) => {
                        const isSelected = selectedVendors.includes(vendor.id);
                        return (
                            <div key={vendor.id} className={`transition-all duration-300 ${isSelected ? '' : 'opacity-100'}`}>
                                {/* Card Area */}
                                <div
                                    onClick={() => handleToggleVendor(vendor.id)}
                                    className={`relative flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all
                                        ${isSelected ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-red-300 bg-red-50 hover:bg-red-100'}`}
                                >
                                    {/* Left: Checkbox & Name */}
                                    <div className="flex items-center gap-4 overflow-hidden">
                                        <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors shrink-0 
                                            ${isSelected ? 'bg-blue-500 border-blue-500' : 'border-gray-400 bg-white'}`}>
                                            {isSelected && (
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            )}
                                        </div>
                                        <div className={`font-bold text-lg truncate ${isSelected ? 'text-blue-700' : 'text-slate-700'}`}>
                                            {vendor.name}
                                        </div>
                                    </div>

                                    {/* Right: Badge Status */}
                                    <div className="text-right shrink-0">
                                        {isSelected ? (
                                            <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded">เลือกแล้ว</span>
                                        ) : (
                                            <span className="text-xs font-bold text-red-500 bg-red-100 px-2 py-1 rounded">ไม่เลือก</span>
                                        )}
                                    </div>
                                </div>

                                {/* Exclusion Reason Input (แสดงเมื่อไม่เลือก) */}
                                {!isSelected && (
                                    <div className="mt-2 ml-4 mr-1 animate-fade-in-down">
                                        <label className="text-xs font-bold text-red-500 mb-1 block">
                                            ระบุเหตุผลที่ไม่เชิญรายนี้: <span className="text-red-600">*</span>
                                        </label>
                                        <input 
                                            type="text" 
                                            value={exclusionReasons[vendor.id] || ''}
                                            // Update เหตุผลผ่าน prop setExclusionReasons
                                            onChange={(e) => setExclusionReasons(prev => ({ ...prev, [vendor.id]: e.target.value }))}
                                            placeholder="เช่น งานเต็มมือ, ประวัติล่าช้า..."
                                            className="w-full border-red-300 rounded-md text-sm p-2 focus:ring-red-500 focus:border-red-500 shadow-sm"
                                            onClick={(e) => e.stopPropagation()} // กันไม่ให้ click input แล้วไป trigger การเลือก card
                                        />
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default MultiVendorSelector;