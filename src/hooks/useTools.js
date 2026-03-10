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