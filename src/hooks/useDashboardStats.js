import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboard-kpis'],
    queryFn: async () => {
      const [analyticsRes, activeToolsRes, departmentsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/analytics`),
        axios.get(`${API_BASE_URL}/tools?status=active`),
        axios.get(`${API_BASE_URL}/departments`)
      ]);

      return {
        analytics: analyticsRes.data,
        activeToolsCount: activeToolsRes.data.length,
        departmentsCount: departmentsRes.data.length
      };
    }
  });
};