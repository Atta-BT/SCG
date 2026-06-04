import { useState, useEffect, useMemo } from 'react';
import { buildApiUrl, fetchJson } from '../utils/api';

/**
 * Custom hook that fetches vendor data from the backend and groups them by job type.
 * Eliminates duplicated fetch + grouping logic from NormalForm and SpecialForm.
 *
 * @returns {{ fetchedVendors: Array, groupedVendors: Array, isLoading: boolean }}
 */
export function useVendors() {
  const [fetchedVendors, setFetchedVendors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchVendorData = async () => {
      setIsLoading(true);
      try {
        const apiUrl = buildApiUrl({ action: 'get_vendors' });
        const result = await fetchJson(apiUrl);

        const mappedData = result.map(item => ({
          id: parseInt(item.Contractor_ID),
          name: item.Name,
          email: item.Email,
          isActive: true,
          jobTypeCode: item.JobType_Code || 'N/A',
          jobTypeName: item.JobType_Name || 'ไม่ระบุ',
          jobTypeId: parseInt(item.JobType_ID) || 999,
        }));

        setFetchedVendors(mappedData);
      } catch (error) {
        console.error('Error fetching vendors:', error);
        alert('ไม่สามารถดึงข้อมูลผู้รับเหมาได้: ' + error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVendorData();
  }, []);

  const groupedVendors = useMemo(() => {
    const groups = {};
    fetchedVendors.forEach(vendor => {
      const code = vendor.jobTypeCode;
      if (!groups[code]) {
        groups[code] = {
          title: code,
          typeName: vendor.jobTypeName,
          sortId: vendor.jobTypeId,
          vendors: [],
        };
      }
      groups[code].vendors.push(vendor);
    });
    return Object.values(groups).sort((a, b) => a.sortId - b.sortId);
  }, [fetchedVendors]);

  return { fetchedVendors, groupedVendors, isLoading };
}
