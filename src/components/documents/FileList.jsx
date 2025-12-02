import React from 'react';

const FileList = ({ files }) => {
  if (!files || files.length === 0) {
    return <span className="text-red-400 text-sm">ไม่มีไฟล์แนบ</span>;
  }

  return (
    <ul className="space-y-2">
      {files.map((file) => (
        <li key={file.id} className="flex items-center gap-2 text-sm text-slate-700 bg-white p-2 rounded border border-gray-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          <span className="truncate">{file.name}</span>
          <span className="text-gray-400 text-xs ml-auto whitespace-nowrap">{file.size}</span>
        </li>
      ))}
    </ul>
  );
};

export default FileList;