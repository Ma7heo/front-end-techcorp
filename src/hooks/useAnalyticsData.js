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

      const analytics = analyticsRes.data;
      const tools = toolsRes.data;
      const departments = departmentsRes.data;

      const currentTotal = analytics.budget_overview.current_month_total;
      const prevTotal = analytics.budget_overview.previous_month_total;

      const spendEvolution = [
        { name: 'Oct', spend: Math.round(prevTotal * 0.85) },
        { name: 'Nov', spend: Math.round(prevTotal * 0.90) },
        { name: 'Dec', spend: Math.round(prevTotal * 0.92) },
        { name: 'Jan', spend: Math.round(prevTotal * 0.98) },
        { name: 'Feb', spend: prevTotal },
        { name: 'Mar', spend: currentTotal },
      ];

      return {
        analytics,
        tools,
        departments,
        charts: {
          spendEvolution
        }
      };
    }
  });
};