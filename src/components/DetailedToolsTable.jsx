import { useState } from 'react';
import { MoreVertical, Eye, Edit2, Trash2, ExternalLink, X, Archive } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';
import TableSkeleton from './TableSkeleton';
import { useDeleteTools, useArchiveTools } from '../hooks/useTools';
import EmptyState from './EmptyState';
import ToolDetailsModal from './ToolDetailsModal';

export default function DetailedToolsTable({ tools, isLoading }) {
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const deleteMutation = useDeleteTools();
  const archiveMutation = useArchiveTools();

  const [selectedIds, setSelectedIds] = useState([]);
  const [viewingTool, setViewingTool] = useState(null);

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(tools.map(tool => tool.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) 
        ? prev.filter(selectedId => selectedId !== id)
        : [...prev, id] 
    );
  };

  const handleSingleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteMutation.mutate([id], {
        onSuccess: () => {
          setOpenDropdownId(null); 
          setSelectedIds(prev => prev.filter(sid => sid !== id));
        }
      });
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedIds.length} tool(s)?`)) {
      deleteMutation.mutate(selectedIds, {
        onSuccess: () => setSelectedIds([])
      });
    }
  };

  const handleSingleArchive = (id, name) => {
    if (window.confirm(`Archive ${name}? Its status will be set to unused.`)) {
      archiveMutation.mutate([id], {
        onSuccess: () => {
          setOpenDropdownId(null);
          setSelectedIds(prev => prev.filter(sid => sid !== id));
        }
      });
    }
  };

  const handleBulkArchive = () => {
    if (window.confirm(`Archive ${selectedIds.length} tool(s)?`)) {
      archiveMutation.mutate(selectedIds, {
        onSuccess: () => setSelectedIds([])
      });
    }
  };

  if (isLoading) return <TableSkeleton />;
  if (!tools || tools.length === 0) {
    return (
      <EmptyState 
        title="No tools found" 
        description="We couldn't find any tools matching your current filters. Try adjusting your search criteria."
        actionText="Clear all filters"
        onAction={() => window.dispatchEvent(new CustomEvent('clear-filters'))}
      />
    );
  }

  const isAllSelected = tools.length > 0 && selectedIds.length === tools.length;

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/50">
                <th className="px-6 py-4 w-12">
                    <input 
                      type="checkbox" 
                      checked={isAllSelected}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer w-4 h-4" 
                    />
                  </th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500">Tool</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500">Category</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500">Vendor & Link</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500">Department</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500">Users</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500">Monthly Cost</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500">Status</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500">Last Update</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 relative">
              {tools.map((tool) => {
                const isSelected = selectedIds.includes(tool.id);
                
                return (
                  <tr key={tool.id} className={`hover:bg-gray-50 transition-colors duration-150 group ${isSelected ? 'bg-indigo-50/30' : ''}`}>
                      
                      {/* Checkbox individuelle */}
                      <td className="px-6 py-4">
                        <input 
                          type="checkbox" 
                          checked={isSelected}
                          onChange={() => handleSelectOne(tool.id)}
                          className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer w-4 h-4" 
                        />
                      </td>                
                  {/* Tool (Icon + Name) */}
                  <td className="px-6 py-4 max-w-[200px]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center overflow-hidden shrink-0 border border-gray-200">
                        {tool.icon_url ? (
                          <img src={tool.icon_url} alt={tool.name} className="w-full h-full object-contain p-1" onError={(e) => { e.target.style.display = 'none'; }} />
                        ) : (
                          <span className="text-indigo-600 font-bold text-sm">{tool.name?.charAt(0) || '?'}</span>
                        )}
                      </div>
                      <span className="font-bold text-slate-900 truncate" title={tool.name}>{tool.name}</span>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {tool.category || 'N/A'}
                  </td>

                  {/* Vendor & Website */}
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900">{tool.vendor || 'Unknown'}</div>
                    {tool.website_url && (
                      <a href={tool.website_url} target="_blank" rel="noreferrer" className="text-xs text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 mt-0.5 transition-colors">
                        Website <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </td>
                  
                  {/* Department */}
                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">{tool.owner_department || 'N/A'}</td>
                  
                  {/* Users */}
                  <td className="px-6 py-4 text-sm text-gray-600">{tool.active_users_count || 0}</td>
                  
                  {/* Monthly Cost */}
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{formatCurrency(tool.monthly_cost)}</td>
                  
                  {/* Status */}
                  <td className="px-6 py-4"><StatusBadge status={tool.status || 'unknown'} /></td>
                  
                  {/* Last Update */}
                  <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{formatDate(tool.updated_at)}</td>
                  
                  {/* Actions */}
                  <td className="px-6 py-4 text-right relative">
                    <button onClick={() => toggleDropdown(tool.id)} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-md transition-all opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                    {openDropdownId === tool.id && (
                      <div className="absolute right-8 top-10 w-36 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-10 flex flex-col">
                        <button 
                          onClick={() => { setViewingTool(tool); setOpenDropdownId(null); }}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left w-full transition-colors"
                        >
                          <Eye className="w-4 h-4" /> View Details
                        </button>
                        <button 
                          onClick={() => handleSingleArchive(tool.id, tool.name)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-amber-600 hover:bg-amber-50 text-left w-full transition-colors"
                        >
                          <Archive className="w-4 h-4" /> Archive
                        </button>
                        <div className="h-px bg-gray-100 my-1"></div>
                        <button 
                          onClick={() => handleSingleDelete(tool.id, tool.name)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left w-full transition-colors"
                        >
                          <Trash2 className="w-4 h-4" /> Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selectedIds.length > 0 && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-6 z-50 animate-[slide-up_0.2s_ease-out]">
            
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center bg-indigo-500 text-white w-6 h-6 rounded-full text-xs font-bold">
                {selectedIds.length}
              </span>
              <span className="text-sm font-medium text-slate-200">selected</span>
            </div>

            <div className="w-px h-5 bg-slate-700"></div>

            <div className="flex items-center gap-4 text-sm font-medium">
              <button
                onClick={handleBulkArchive}
                className="hover:text-indigo-300 transition-colors flex items-center gap-2">
                <Archive className="w-4 h-4" /> Archive
              </button>
              <button 
                onClick={handleBulkDelete}
                disabled={deleteMutation.isPending}
                className="text-red-400 hover:text-red-300 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {deleteMutation.isPending ? 'Deleting...' : <><Trash2 className="w-4 h-4" /> Delete</>}
              </button>
            </div>

            <div className="w-px h-5 bg-slate-700"></div>

            <button 
              onClick={() => setSelectedIds([])} 
              className="p-1 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
              title="Clear selection"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <ToolDetailsModal 
        tool={viewingTool} 
        isOpen={!!viewingTool} 
        onClose={() => setViewingTool(null)} 
      />
    </>
  );
}