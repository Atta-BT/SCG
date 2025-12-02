import React from 'react';

const PdfPreviewModal = ({ file, onClose }) => {
    if (!file) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/80">
            <div className="absolute inset-0" onClick={onClose}></div>
            
            <div className="relative bg-white w-full h-full max-w-5xl max-h-[90vh] rounded-xl shadow-2xl flex flex-col overflow-hidden animate-scale-up">
                <div className="flex justify-between items-center p-4 border-b bg-slate-50">
                    <div className="flex items-center gap-3">
                        <div className="bg-red-100 p-2 rounded text-red-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">{file.name}</h3>
                            <p className="text-xs text-slate-500">Preview Mode</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="px-4 py-2 bg-white border hover:bg-red-50 hover:text-red-600 hover:border-red-200 rounded-lg text-sm font-semibold transition-all">
                        Close
                    </button>
                </div>

                <div className="flex-1 bg-gray-200 relative">
                    {file.url ? (
                        <iframe src={file.url} className="w-full h-full" title="PDF Viewer"></iframe>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            <p>ไม่พบ URL ของไฟล์นี้ใน Mock Data</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PdfPreviewModal;