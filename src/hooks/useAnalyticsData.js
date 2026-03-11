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

      const costByDeptMap = tools
        .filter(t => t.status !== 'unused')
        .reduce((acc, tool) => {
          const dept = tool.owner_department || 'Unknown';
          acc[dept] = (acc[dept] || 0) + tool.monthly_cost;
          return acc;
        }, {});

      const costByDepartment = Object.entries(costByDeptMap)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value);

      const topExpensiveTools = [...tools]
        .map(tool => ({ ...tool, monthly_cost: Number(tool.monthly_cost) || 0 }))
        .filter(tool => tool.monthly_cost > 0)
        .sort((a, b) => b.monthly_cost - a.monthly_cost)
        .slice(0, 5)
        .map(tool => ({
          name: tool.name,
          cost: tool.monthly_cost
        }));

      const totalUsers = analytics.cost_analytics.total_users || 1;

      const safeActiveTools = tools
        .filter(t => t.status !== 'unused')
        .map(t => ({
          ...t,
          active_users_count: Number(t.active_users_count) || 0
        }));
      
      const sortedByUsage = [...safeActiveTools].sort((a, b) => b.active_users_count - a.active_users_count);

      const formatUsageTool = (t) => ({
        id: t.id,
        name: t.name,
        users: t.active_users_count,
        adoptionRate: Math.round((t.active_users_count / totalUsers) * 100),
        icon: t.icon_url
      });

      const adoptionRates = sortedByUsage.map(formatUsageTool);
      const mostUsedTools = sortedByUsage.slice(0, 5).map(formatUsageTool);
      const leastUsedTools = [...sortedByUsage].reverse().slice(0, 5).map(formatUsageTool);
      return {
        analytics,
        tools,
        departments,
        charts: {
          spendEvolution,
          costByDepartment,
          topExpensiveTools
        },
        usage: {
          adoptionRates,
          mostUsedTools,
          leastUsedTools
        }
      };
    }
  });
};