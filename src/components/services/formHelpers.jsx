export const appendFilesToFormData = (formData, attachedFiles) => {
    if (attachedFiles && attachedFiles.length > 0) {
        attachedFiles.forEach((item) => {
            // 1. เช็คหาไฟล์จริง (Upload ใหม่)
            let fileToUpload = null;
            if (item instanceof File) fileToUpload = item;
            else if (item.fileObject instanceof File) fileToUpload = item.fileObject;
            else if (item.originFileObj instanceof File) fileToUpload = item.originFileObj;
            else if (item.file instanceof File) fileToUpload = item.file;

            if (fileToUpload) {
                formData.append('files[]', fileToUpload);
            } 
            // 2. เช็คหา URL (Mock Data / ไฟล์เดิม)
            else if (item.url) {
                const fileData = JSON.stringify({ name: item.name, url: item.url });
                formData.append('existing_files[]', fileData);
            }
        });
    }
};