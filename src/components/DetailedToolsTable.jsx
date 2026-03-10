import { useState } from 'react';
import { MoreVertical, ArrowUpDown, Eye, Edit2, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';
import TableSkeleton from './TableSkeleton';

export default function DetailedToolsTable({ tools, isLoading }) {
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  if (isLoading) return <TableSkeleton />;
  if (!tools || tools.length === 0) return <div className="p-8 text-center text-gray-500 bg-white rounded-xl border border-gray-200">No tools found matching your criteria.</div>;

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="overflow-x-auto min-h-[500px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/50">
              <th className="px-6 py-4 w-12">
                <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
              </th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Tool Details</th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Department</th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Users</th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Monthly Cost</th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Status</th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Last Update</th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 relative">
            {tools.map((tool) => (
              <tr key={tool.id} className="hover:bg-gray-50 transition-colors duration-150 group">
                <td className="px-6 py-4">
                  <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                </td>
                
                <td className="px-6 py-4 max-w-[300px]">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center overflow-hidden shrink-0 border border-gray-200 mt-1">
                      {tool.icon_url ? (
                        <img src={tool.icon_url} alt={tool.name} className="w-full h-full object-contain p-1" onError={(e) => { e.target.style.display = 'none'; }} />
                      ) : (
                        <span className="text-indigo-600 font-bold text-sm">{tool.name?.charAt(0) || '?'}</span>
                      )}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 truncate" title={tool.name}>{tool.name}</span>
                        <span className="text-[10px] font-medium px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full border border-gray-200">{tool.category}</span>
                      </div>
                      <span className="text-xs text-gray-500 truncate mt-0.5" title={tool.description}>{tool.description || 'No description available'}</span>
                    </div>
                  </div>
                </td>
                
                <td className="px-6 py-4 text-sm text-gray-600">{tool.owner_department || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{tool.active_users_count || 0}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{formatCurrency(tool.monthly_cost)}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={tool.status || 'unknown'} />
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{formatDate(tool.updated_at)}</td>
                
                <td className="px-6 py-4 text-right relative">
                  <button 
                    onClick={() => toggleDropdown(tool.id)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-md transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </button>

                  {openDropdownId === tool.id && (
                    <div className="absolute right-8 top-10 w-36 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-10 flex flex-col">
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left">
                        <Eye className="w-4 h-4" /> View Details
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left">
                        <Edit2 className="w-4 h-4" /> Edit Tool
                      </button>
                      <div className="h-px bg-gray-100 my-1"></div>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left">
                        <Trash2 className="w-4 h-4" /> Disable
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}