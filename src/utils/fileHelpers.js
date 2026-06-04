// Shared file handling utilities used by ContentModal, FileManagementSection, etc.

/**
 * Process raw FileList input into standardized file objects for state.
 * @param {FileList} fileList - From an <input type="file"> event
 * @returns {Array<{name: string, size: string, date: string, url: string, fileObject: File}>}
 */
export function processFileInput(fileList) {
  return Array.from(fileList).map(file => ({
    name: file.name,
    size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
    date: new Date().toLocaleDateString('th-TH'),
    url: URL.createObjectURL(file),
    fileObject: file,
  }));
}

/**
 * Trigger a browser download for a file object.
 * @param {{name: string, url?: string, fileObject?: File}} file
 */
export function downloadFile(file) {
  const fileUrl = file.url || (file.fileObject ? URL.createObjectURL(file.fileObject) : null);
  if (!fileUrl) {
    alert('ไม่สามารถดาวน์โหลดไฟล์ได้ (ไม่มี URL)');
    return;
  }
  const link = document.createElement('a');
  link.href = fileUrl;
  link.download = file.name;
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Get a previewable URL for a file (either its stored url or a blob URL).
 * @param {{url?: string, fileObject?: File}} file
 * @returns {string|null}
 */
export function getFilePreviewUrl(file) {
  return file.url || (file.fileObject ? URL.createObjectURL(file.fileObject) : null);
}
