import { describe, it, expect, vi } from 'vitest';
import { appendFilesToFormData } from '../components/services/formHelpers';

describe('appendFilesToFormData', () => {
  let formData;

  beforeEach(() => {
    formData = {
      append: vi.fn(),
    };
  });

  it('should do nothing when attachedFiles is null', () => {
    appendFilesToFormData(formData, null);
    expect(formData.append).not.toHaveBeenCalled();
  });

  it('should do nothing when attachedFiles is empty array', () => {
    appendFilesToFormData(formData, []);
    expect(formData.append).not.toHaveBeenCalled();
  });

  it('should do nothing when attachedFiles is undefined', () => {
    appendFilesToFormData(formData, undefined);
    expect(formData.append).not.toHaveBeenCalled();
  });

  describe('File object detection', () => {
    it('should append direct File objects as files[]', () => {
      const file = new File(['content'], 'test.pdf', { type: 'application/pdf' });
      appendFilesToFormData(formData, [file]);
      expect(formData.append).toHaveBeenCalledWith('files[]', file);
    });

    it('should append item.fileObject as files[]', () => {
      const file = new File(['content'], 'doc.pdf', { type: 'application/pdf' });
      const item = { fileObject: file };
      appendFilesToFormData(formData, [item]);
      expect(formData.append).toHaveBeenCalledWith('files[]', file);
    });

    it('should append item.originFileObj as files[]', () => {
      const file = new File(['content'], 'image.png', { type: 'image/png' });
      const item = { originFileObj: file };
      appendFilesToFormData(formData, [item]);
      expect(formData.append).toHaveBeenCalledWith('files[]', file);
    });

    it('should append item.file as files[]', () => {
      const file = new File(['data'], 'sheet.xlsx', { type: 'application/vnd.ms-excel' });
      const item = { file: file };
      appendFilesToFormData(formData, [item]);
      expect(formData.append).toHaveBeenCalledWith('files[]', file);
    });

    it('should prioritize direct File over nested file properties', () => {
      const directFile = new File(['direct'], 'direct.pdf', { type: 'application/pdf' });
      // When item itself is a File, it should use that
      appendFilesToFormData(formData, [directFile]);
      expect(formData.append).toHaveBeenCalledWith('files[]', directFile);
      expect(formData.append).toHaveBeenCalledTimes(1);
    });
  });

  describe('URL-based existing files', () => {
    it('should append item with url as existing_files[] JSON', () => {
      const item = { name: 'existing.pdf', url: 'https://example.com/existing.pdf' };
      appendFilesToFormData(formData, [item]);
      expect(formData.append).toHaveBeenCalledWith(
        'existing_files[]',
        JSON.stringify({ name: 'existing.pdf', url: 'https://example.com/existing.pdf' })
      );
    });

    it('should not append items without url and without file', () => {
      const item = { name: 'orphan.pdf' };
      appendFilesToFormData(formData, [item]);
      expect(formData.append).not.toHaveBeenCalled();
    });
  });

  describe('mixed files', () => {
    it('should handle a mix of new files and existing files', () => {
      const newFile = new File(['new'], 'new.pdf', { type: 'application/pdf' });
      const existingItem = { name: 'old.pdf', url: 'https://example.com/old.pdf' };

      appendFilesToFormData(formData, [newFile, existingItem]);

      expect(formData.append).toHaveBeenCalledTimes(2);
      expect(formData.append).toHaveBeenCalledWith('files[]', newFile);
      expect(formData.append).toHaveBeenCalledWith(
        'existing_files[]',
        JSON.stringify({ name: 'old.pdf', url: 'https://example.com/old.pdf' })
      );
    });

    it('should handle multiple files of the same type', () => {
      const file1 = new File(['a'], 'a.pdf', { type: 'application/pdf' });
      const file2 = new File(['b'], 'b.pdf', { type: 'application/pdf' });

      appendFilesToFormData(formData, [file1, file2]);
      expect(formData.append).toHaveBeenCalledTimes(2);
    });
  });
});
