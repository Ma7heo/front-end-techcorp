import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { 
  MoreVertical, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight,
  Eye,
  Edit2,
  Trash2
} from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function RecentTools() {
  const [page, setPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: 'updated_at', order: 'desc' });
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const { data: tools, isLoading, isError } = useQuery({
    queryKey: ['tools', page, sortConfig],
    queryFn: async () => {
      const response = await axios.get(
        `https://tt-jsonserver-01.alt-tools.tech/tools?_page=${page}&_limit=10&_sort=${sortConfig.key}&_order=${sortConfig.order}`
      );
      return response.data;
    }
  });

  const handleSort = (key) => {
    setSortConfig((current) => ({
      key,
      order: current.key === key && current.order === 'asc' ? 'desc' : 'asc',
    }));
  };

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  if (isLoading) return <div className="p-6 text-gray-500 bg-white rounded-xl border mt-8">Chargement du tableau...</div>;
  if (isError) return <div className="p-6 text-red-500 bg-white rounded-xl border mt-8">Erreur de chargement.</div>;

  return (
    <div className="bg-white rounded-xl border border-gray-200 mt-8 overflow-hidden shadow-sm">
      <div className="px-6 py-5 border-b border-gray-200">
        <h2 className="text-lg font-bold text-slate-900">Tools Directory</h2>
      </div>

      <div className="overflow-x-auto min-h-[400px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/50">
              <th 
                className="px-6 py-3 text-sm font-medium text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center gap-1">
                  Tool <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Department</th>
              <th 
                className="px-6 py-3 text-sm font-medium text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('active_users_count')}
              >
                <div className="flex items-center gap-1">
                  User <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              
              <th 
                className="px-6 py-3 text-sm font-medium text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('monthly_cost')}
              >
                <div className="flex items-center gap-1">
                  Monthly Cost <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Status</th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 relative">
            {tools?.map((tool) => (
              <tr key={tool.id} className="hover:bg-gray-50 transition-colors duration-150">
                <td className="px-6 py-4 max-w-[200px] sm:max-w-[250px]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center overflow-hidden shrink-0 border border-gray-100">
                      {tool.icon_url ? (
                        <img 
                          src={tool.icon_url} 
                          alt={tool.name} 
                          className="w-full h-full object-contain p-1"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      ) : (
                        <span className="text-indigo-600 font-bold text-xs">
                          {tool.name?.charAt(0) || '?'}
                        </span>
                      )}
                    </div>
                    
                    <span 
                      className="font-medium text-slate-900 truncate"
                      title={tool.name}
                    >
                      {tool.name || 'Unknown'}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{tool.owner_department || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{tool.active_users_count || 0}</td>
                <td className="px-6 py-4 text-sm text-gray-600">€{(tool.monthly_cost || 0).toLocaleString()}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={tool.status || 'unknown'} />
                </td>
                
                <td className="px-6 py-4 text-right relative">
                  <button 
                    onClick={() => toggleDropdown(tool.id)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {openDropdownId === tool.id && (
                    <div className="absolute right-8 top-10 w-36 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-10 flex flex-col">
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left">
                        <Eye className="w-4 h-4" /> View
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left">
                        <Edit2 className="w-4 h-4" /> Edit
                      </button>
                      <div className="h-px bg-gray-100 my-1"></div>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left">
                        <Trash2 className="w-4 h-4" /> Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer (10 items/page) */}
      <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50/50">
        <span className="text-sm text-gray-500">
          Page {page}
        </span>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 border border-gray-200 rounded-md bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setPage(p => p + 1)}
            disabled={tools?.length < 10}
            className="p-2 border border-gray-200 rounded-md bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}