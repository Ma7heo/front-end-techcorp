import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

export const useAnalyticsData = () => {
  return useQuery({
    queryKey: ['analytics-page-data'],
    queryFn: async () => {
      const [analyticsRes, toolsRes, departmentsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/analytics`),
        axios.get(`${API_BASE_URL}/tools`),
        axios.get(`${API_BASE_URL}/departments`)
      ]);

      return {
        analytics: analyticsRes.data,
        tools: toolsRes.data,
        departments: departmentsRes.data
      };
    }
  });
};