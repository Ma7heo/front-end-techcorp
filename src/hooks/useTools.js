import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

export const useRecentTools = (page, sortConfig) => {
  return useQuery({
    queryKey: ['recent-tools', page, sortConfig],
    queryFn: async () => {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const dateString = thirtyDaysAgo.toISOString();

      const response = await axios.get(
        `${API_BASE_URL}/tools?_page=${page}&_limit=10&_sort=${sortConfig.key}&_order=${sortConfig.order}&updated_at_gte=${dateString}`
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

export const useAddTool = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (newTool) => {
      const completeTool = {
        ...newTool,
        active_users_count: 0,
        icon_url: "",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      
      const response = await axios.post(`${API_BASE_URL}/tools`, completeTool);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-tools'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-kpis'] });
    }
  });
};

export const useDeleteTools = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (toolIds) => {
      const deletePromises = toolIds.map(id => 
        axios.delete(`${API_BASE_URL}/tools/${id}`)
      );
      return Promise.all(deletePromises);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-tools'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-kpis'] });
    }
  });
};

export const useArchiveTools = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (toolIds) => {
      const archivePromises = toolIds.map(id => 
        axios.patch(`${API_BASE_URL}/tools/${id}`, { status: 'unused' })
      );
      return Promise.all(archivePromises);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-tools'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-kpis'] });
    }
  });
};

export const useEditTool = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updatedData }) => {
      const response = await axios.patch(`${API_BASE_URL}/tools/${id}`, {
        ...updatedData,
        updated_at: new Date().toISOString()
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-tools'] });
      queryClient.invalidateQueries({ queryKey: ['recent-tools'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-kpis'] });
    }
  });
};