import { describe, it, expect } from 'vitest';
import { jobData } from '../data/mockData';
import { vendorList } from '../data/vendorData';
import { documentSets } from '../data/documentData';
import { standardReasons } from '../data/reasonWork';

describe('mockData - jobData', () => {
  it('should export a non-empty array', () => {
    expect(Array.isArray(jobData)).toBe(true);
    expect(jobData.length).toBeGreaterThan(0);
  });

  it('each job should have required fields', () => {
    jobData.forEach((job) => {
      expect(job).toHaveProperty('id');
      expect(job).toHaveProperty('jrNumber');
      expect(job).toHaveProperty('medianPrice');
      expect(job).toHaveProperty('method');
      expect(job).toHaveProperty('materials');
      expect(job).toHaveProperty('category');
    });
  });

  it('each job id should be unique', () => {
    const ids = jobData.map((j) => j.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('method should be either normal or urgent', () => {
    jobData.forEach((job) => {
      expect(['normal', 'urgent']).toContain(job.method);
    });
  });

  it('medianPrice should be a positive number', () => {
    jobData.forEach((job) => {
      expect(typeof job.medianPrice).toBe('number');
      expect(job.medianPrice).toBeGreaterThan(0);
    });
  });

  it('materials should be a non-empty array of strings', () => {
    jobData.forEach((job) => {
      expect(Array.isArray(job.materials)).toBe(true);
      expect(job.materials.length).toBeGreaterThan(0);
      job.materials.forEach((m) => {
        expect(typeof m).toBe('string');
      });
    });
  });

  it('urgent jobs should have urgentType set', () => {
    jobData.filter((j) => j.method === 'urgent').forEach((job) => {
      expect(job.urgentType).not.toBeNull();
    });
  });

  it('normal jobs should have urgentType as null', () => {
    jobData.filter((j) => j.method === 'normal').forEach((job) => {
      expect(job.urgentType).toBeNull();
    });
  });
});

describe('vendorData - vendorList', () => {
  it('should export a non-empty array', () => {
    expect(Array.isArray(vendorList)).toBe(true);
    expect(vendorList.length).toBeGreaterThan(0);
  });

  it('each vendor should have required fields', () => {
    vendorList.forEach((vendor) => {
      expect(vendor).toHaveProperty('id');
      expect(vendor).toHaveProperty('name');
      expect(vendor).toHaveProperty('rating');
      expect(vendor).toHaveProperty('jobsCompleted');
      expect(vendor).toHaveProperty('category');
    });
  });

  it('each vendor id should be unique', () => {
    const ids = vendorList.map((v) => v.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('rating should be between 0 and 5', () => {
    vendorList.forEach((vendor) => {
      expect(vendor.rating).toBeGreaterThanOrEqual(0);
      expect(vendor.rating).toBeLessThanOrEqual(5);
    });
  });

  it('jobsCompleted should be a non-negative integer', () => {
    vendorList.forEach((vendor) => {
      expect(Number.isInteger(vendor.jobsCompleted)).toBe(true);
      expect(vendor.jobsCompleted).toBeGreaterThanOrEqual(0);
    });
  });

  it('should have vendors in all expected categories', () => {
    const categories = new Set(vendorList.map((v) => v.category));
    const expectedCategories = [
      'งานก่อสร้าง',
      'งานทั่วไป',
      'งานระบบ/วิศวกรรม',
      'งานซ่อมบำรุง',
      'งานไฟฟ้า',
      'งานตกแต่งภายใน',
    ];
    expectedCategories.forEach((cat) => {
      expect(categories.has(cat)).toBe(true);
    });
  });

  it('each category should have at least 2 vendors', () => {
    const groups = {};
    vendorList.forEach((v) => {
      groups[v.category] = (groups[v.category] || 0) + 1;
    });
    Object.values(groups).forEach((count) => {
      expect(count).toBeGreaterThanOrEqual(2);
    });
  });
});

describe('documentData - documentSets', () => {
  it('should export an object with numeric keys', () => {
    expect(typeof documentSets).toBe('object');
    expect(Object.keys(documentSets).length).toBeGreaterThan(0);
  });

  it('each document set should have materials, labor, and files', () => {
    Object.values(documentSets).forEach((set) => {
      expect(set).toHaveProperty('materials');
      expect(set).toHaveProperty('labor');
      expect(set).toHaveProperty('files');
    });
  });

  it('materials and labor should have name and url fields', () => {
    Object.values(documentSets).forEach((set) => {
      expect(set.materials).toHaveProperty('name');
      expect(set.materials).toHaveProperty('url');
      expect(set.labor).toHaveProperty('name');
      expect(set.labor).toHaveProperty('url');
    });
  });

  it('files should be a non-empty array', () => {
    Object.values(documentSets).forEach((set) => {
      expect(Array.isArray(set.files)).toBe(true);
      expect(set.files.length).toBeGreaterThan(0);
    });
  });

  it('each file in files array should have id, name, size, and date', () => {
    Object.values(documentSets).forEach((set) => {
      set.files.forEach((file) => {
        expect(file).toHaveProperty('id');
        expect(file).toHaveProperty('name');
        expect(file).toHaveProperty('size');
        expect(file).toHaveProperty('date');
      });
    });
  });
});

describe('reasonWork - standardReasons', () => {
  it('should export a non-empty array', () => {
    expect(Array.isArray(standardReasons)).toBe(true);
    expect(standardReasons.length).toBeGreaterThan(0);
  });

  it('each reason should be a non-empty string', () => {
    standardReasons.forEach((reason) => {
      expect(typeof reason).toBe('string');
      expect(reason.trim().length).toBeGreaterThan(0);
    });
  });

  it('reasons should be numbered sequentially', () => {
    standardReasons.forEach((reason, index) => {
      expect(reason.startsWith(`${index + 1}.`)).toBe(true);
    });
  });
});
