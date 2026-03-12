import { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Edit2, Trash2, Calendar } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { useRecentTools, useDeleteTools } from '../hooks/useTools';
import TableSkeleton from './TableSkeleton';
import ErrorState from './ErrorState';
import ToolDetailsModal from './ToolDetailsModal';
import EditToolModal from './EditToolModal';
import { formatCurrency } from '../utils/formatters';

export default function RecentTools() {
  const [page, setPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: 'updated_at', order: 'desc' });
  
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [viewingTool, setViewingTool] = useState(null);
  const [editingTool, setEditingTool] = useState(null);
  
  const deleteMutation = useDeleteTools();
  const { data: tools, isLoading, isError, refetch } = useRecentTools(page, sortConfig);

  const handleSort = (key) => {
    setSortConfig((current) => ({
      key,
      order: current.key === key && current.order === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleRowClick = (e, id) => {
    if (e.target.closest('button')) return;
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const handleSingleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteMutation.mutate([id], { onSuccess: () => setOpenDropdownId(null) });
    }
  };

  if (isLoading) return <TableSkeleton />;
  if (isError) return <ErrorState message="Impossible de charger la liste des outils." onRetry={refetch} />;

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 mt-8 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
          <h2 className="text-lg font-bold text-slate-900">Recent Tools</h2>
          <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>Last 30 days</span>
          </div>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/50">
                <th className="px-6 py-3 text-sm font-medium text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('name')}>Tool</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('owner_department')}>Department</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('active_users_count')}>Users</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('monthly_cost')}>Monthly Cost</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('status')}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 relative">
              {tools?.map((tool) => (
                <tr 
                  key={tool.id} 
                  onClick={(e) => handleRowClick(e, tool.id)}
                  className="hover:bg-gray-50 transition-colors duration-150 cursor-pointer relative"
                >
                  <td className="px-6 py-4 max-w-[200px] sm:max-w-[250px]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-md bg-gray-50 flex items-center justify-center overflow-hidden shrink-0 border border-gray-100">
                        {tool.icon_url ? <img src={tool.icon_url} alt={tool.name} className="w-full h-full object-contain p-1" onError={(e) => { e.target.style.display = 'none'; }} /> : <span className="text-indigo-600 font-bold text-xs">{tool.name?.charAt(0) || '?'}</span>}
                      </div>
                      <span className="font-medium text-slate-900 truncate" title={tool.name}>{tool.name || 'Unknown'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{tool.owner_department || 'N/A'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{tool.active_users_count || 0}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{formatCurrency(tool.monthly_cost)}</td>
                  
                  <td className="px-6 py-4 relative">
                    <StatusBadge status={tool.status || 'unknown'} />
                    
                    {openDropdownId === tool.id && (
                      <div className="absolute right-10 top-1/2 -translate-y-1/2 w-36 bg-white border border-gray-200 rounded-lg shadow-xl py-1 z-50 flex flex-col">
                        <button 
                          onClick={(e) => { e.stopPropagation(); setViewingTool(tool); setOpenDropdownId(null); }} 
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left"
                        >
                          <Eye className="w-4 h-4" /> View
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setEditingTool(tool); setOpenDropdownId(null); }} 
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left"
                        >
                          <Edit2 className="w-4 h-4" /> Edit
                        </button>
                        <div className="h-px bg-gray-100 my-1"></div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleSingleDelete(tool.id, tool.name); }} 
                          className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left"
                        >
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

        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50/50">
          <span className="text-sm text-gray-500">Page {page}</span>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-2 border border-gray-200 rounded-md bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => setPage(p => p + 1)} disabled={tools?.length < 10} className="p-2 border border-gray-200 rounded-md bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      <ToolDetailsModal tool={viewingTool} isOpen={!!viewingTool} onClose={() => setViewingTool(null)} />
      <EditToolModal tool={editingTool} isOpen={!!editingTool} onClose={() => setEditingTool(null)} />
    </>
  );
}