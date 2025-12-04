// src/components/forms/sections/SingleVendorSelector.jsx
import React from 'react';
import { vendorList } from '../../data/vendorData'; // ปรับ path ตามจริง

const SingleVendorSelector = ({ 
    selectedVendorId, 
    setSelectedVendorId, 
    isNewVendor, 
    setIsNewVendor, 
    newVendorName, 
    setNewVendorName,
    isVendorFixed 
}) => {
    return (
        <div>
            <div className="flex justify-between items-end mb-1">
                <label className="block text-sm font-medium text-slate-700">ผู้รับเหมา <span className="text-red-500">*</span></label>
                {!isVendorFixed && (
                    <button type="button" onClick={() => { setIsNewVendor(!isNewVendor); setNewVendorName(''); setSelectedVendorId(''); }} className="text-xs text-blue-600 hover:underline cursor-pointer">
                        {isNewVendor ? "กลับไปเลือกจากรายชื่อ" : "ระบุรายชื่ออื่น (ไม่มีในระบบ)"}
                    </button>
                )}
            </div>

            {isVendorFixed ? (
                <div className="relative">
                    <select disabled value={selectedVendorId} className="w-full border-gray-300 rounded-lg shadow-sm bg-gray-100 text-gray-500 p-2 border cursor-not-allowed">
                        {vendorList.map((vendor) => <option key={vendor.id} value={vendor.id}>{vendor.name}</option>)}
                    </select>
                    <div className="absolute right-8 top-2 text-green-600 flex items-center gap-1 text-sm font-bold">ระบุแล้ว</div>
                </div>
            ) : isNewVendor ? (
                <input type="text" value={newVendorName} onChange={(e) => setNewVendorName(e.target.value)} placeholder="พิมพ์ชื่อบริษัท..." className="w-full border-gray-300 rounded-lg shadow-sm focus:border-red-500 p-2 border" autoFocus />
            ) : (
                <select value={selectedVendorId} onChange={(e) => setSelectedVendorId(e.target.value)} className="w-full border-gray-300 rounded-lg shadow-sm focus:border-red-500 p-2 border">
                    <option value="">-- กรุณาเลือกผู้รับเหมา --</option>
                    {vendorList.map((vendor) => <option key={vendor.id} value={vendor.id}>{vendor.name}</option>)}
                </select>
            )}
        </div>
    );
};

export default SingleVendorSelector;