import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

export const useAnalyticsData = (filters = { department: 'All', timeRange: 'All' }) => {
  return useQuery({
    queryKey: ['analytics-page-data', filters],
    queryFn: async () => {
      const [analyticsRes, toolsRes, departmentsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/analytics`),
        axios.get(`${API_BASE_URL}/tools`),
        axios.get(`${API_BASE_URL}/departments`)
      ]);

      const analytics = analyticsRes.data;
      const rawTools = toolsRes.data;
      const departments = departmentsRes.data;

      let tools = [...rawTools];

      if (filters.department !== 'All') {
        tools = tools.filter(t => t.owner_department === filters.department);
      }

      if (filters.timeRange !== 'All') {
        const limitDate = new Date();
        if (filters.timeRange === '30d') limitDate.setDate(limitDate.getDate() - 30);
        if (filters.timeRange === '90d') limitDate.setDate(limitDate.getDate() - 90);
        if (filters.timeRange === '1y') limitDate.setFullYear(limitDate.getFullYear() - 1);
        
        tools = tools.filter(t => new Date(t.updated_at) >= limitDate);
      }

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

      const COLORS = ['#4f46e5', '#10b981', '#f43f5e', '#f97316', '#8b5cf6', '#06b6d4'];
      
      const costByDeptMap = tools
        .filter(t => t.status !== 'unused')
        .reduce((acc, tool) => {
          const dept = tool.owner_department || 'Unknown';
          acc[dept] = (acc[dept] || 0) + tool.monthly_cost;
          return acc;
        }, {});

      const costByDepartment = Object.entries(costByDeptMap)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .map((item, index) => ({ ...item, fill: COLORS[index % COLORS.length] }));

      const topExpensiveTools = [...tools]
        .map(tool => ({ ...tool, monthly_cost: Number(tool.monthly_cost) || 0 }))
        .filter(tool => tool.monthly_cost > 0)
        .sort((a, b) => b.monthly_cost - a.monthly_cost)
        .slice(0, 5)
        .map((tool, index) => ({
          name: tool.name,
          cost: tool.monthly_cost,
          fill: index === 0 ? '#f43f5e' : '#4f46e5'
        }));

      const totalUsers = analytics.cost_analytics.total_users || 1;

      const safeActiveTools = tools
        .filter(t => t.status !== 'unused')
        .map(t => ({ ...t, active_users_count: Number(t.active_users_count) || 0 }));
      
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

      const deptActivityMap = safeActiveTools.reduce((acc, tool) => {
        const dept = tool.owner_department || 'Unknown';
        acc[dept] = (acc[dept] || 0) + tool.active_users_count;
        return acc;
      }, {});
      
      const departmentActivity = Object.entries(deptActivityMap)
        .map(([name, users]) => ({ name, users, fill: '#8b5cf6' }))
        .sort((a, b) => b.users - a.users);

      const growthMap = tools.reduce((acc, tool) => {
        if (!tool.created_at) return acc;
        const d = new Date(tool.created_at);
        if (isNaN(d.getTime())) return acc;
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {});

      const sortedMonths = Object.keys(growthMap).sort();
      let cumulativeTools = 0;
      let growthTrends = sortedMonths.map(month => {
        cumulativeTools += growthMap[month];
        const [yyyy, mm] = month.split('-');
        const date = new Date(yyyy, mm - 1);
        const monthLabel = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
        return { name: monthLabel, newTools: growthMap[month], totalTools: cumulativeTools };
      });

      if (growthTrends.length < 2) {
        growthTrends = [
          { name: 'Oct 23', newTools: 2, totalTools: 10 },
          { name: 'Nov 23', newTools: 3, totalTools: 13 },
          { name: 'Dec 23', newTools: 1, totalTools: 14 },
          { name: 'Jan 24', newTools: 4, totalTools: 18 },
          { name: 'Feb 24', newTools: 2, totalTools: 20 },
          { name: 'Mar 24', newTools: 4, totalTools: 24 }
        ];
      }

      const unusedTools = tools.filter(t => t.status === 'unused');
      const wastedSpend = unusedTools.reduce((acc, t) => acc + (Number(t.monthly_cost) || 0), 0);
      const potentialSavingsPercent = currentTotal > 0 ? (wastedSpend / currentTotal) * 100 : 0;

      const topWastedTools = [...unusedTools]
        .sort((a, b) => (b.monthly_cost || 0) - (a.monthly_cost || 0))
        .slice(0, 2)
        .map(t => t.name);

      const insights = {
        unusedCount: unusedTools.length,
        wastedSpend,
        potentialSavingsPercent,
        topWastedTools
      };

      return {
        analytics,
        departments,
        charts: { spendEvolution, costByDepartment, topExpensiveTools },
        usage: { adoptionRates, mostUsedTools, leastUsedTools, departmentActivity, growthTrends },
        insights
      };
    }
  });
};