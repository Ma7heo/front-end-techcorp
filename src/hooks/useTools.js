import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

export const useRecentTools = (page, sortConfig) => {
  return useQuery({
    queryKey: ['recent-tools', page, sortConfig],
    queryFn: async () => {
      const response = await axios.get(
        `${API_BASE_URL}/tools?_page=${page}&_limit=10&_sort=${sortConfig.key}&_order=${sortConfig.order}`
      );
      return response.data;
    }
  });
};

export const useAllTools = (filters = {}) => {
  return useQuery({
    queryKey: ['all-tools', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      
      if (filters.search) params.append('name_like', filters.search);
      if (filters.status) params.append('status', filters.status);
      if (filters.department) params.append('owner_department', filters.department);
      if (filters.category) params.append('category', filters.category);
      
      if (filters.minCost) params.append('monthly_cost_gte', filters.minCost);
      if (filters.maxCost) params.append('monthly_cost_lte', filters.maxCost);

      const response = await axios.get(`${API_BASE_URL}/tools?${params.toString()}`);
      return response.data;
    }
  });
};

export const useFilterOptions = () => {
  return useQuery({
    queryKey: ['filter-options'],
    queryFn: async () => {
      const [deptRes, toolsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/departments`),
        axios.get(`${API_BASE_URL}/tools`)
      ]);

      const departments = deptRes.data.map(d => d.name);

      const categories = [...new Set(toolsRes.data.map(t => t.category).filter(Boolean))];

      return { departments, categories };
    }
  });
};