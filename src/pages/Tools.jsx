import { useState } from 'react';
import { Filter, Plus, Search, XCircle } from 'lucide-react';
import { useAllTools, useFilterOptions } from '../hooks/useTools';
import ErrorState from '../components/ErrorState';
import DetailedToolsTable from '../components/DetailedToolsTable';
import AddToolModal from '../components/AddToolModal';

export default function Tools() {
  const [filters, setFilters] = useState({
    search: '', 
    status: '', 
    department: '', 
    category: '', 
    minCost: '', 
    maxCost: ''
  });
  
  const { data: tools, isLoading, isError, refetch } = useAllTools(filters);

  const { data: options } = useFilterOptions();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ search: '', status: '', department: '', category: '', minCost: '', maxCost: '' });
  };

  const activeFiltersCount = Object.values(filters).filter(val => val !== '').length;

  return (
    <div className="flex flex-col md:flex-row gap-6">
      
      {/* SIDEBAR (Filtres) */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm sticky top-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <h2 className="font-bold text-slate-900">Filters</h2>
              {activeFiltersCount > 0 && (
                <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-full">{activeFiltersCount}</span>
              )}
            </div>
            {activeFiltersCount > 0 && (
              <button onClick={clearFilters} className="text-sm text-gray-400 hover:text-red-500 transition-colors">
                <XCircle className="w-4 h-4" />
              </button>
            )}
          </div>
          
          <div className="space-y-5">
            {/* Search */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Search Name</label>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" placeholder="Slack, Figma..." value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Status</label>
              <select value={filters.status} onChange={(e) => handleFilterChange('status', e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer">
                <option value="">All Statuses</option>
                <option value="active">Active</option>
                <option value="expiring">Expiring</option>
                <option value="unused">Unused</option>
              </select>
            </div>

            {/* Filtre : Department */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Department</label>
              <select 
                value={filters.department} 
                onChange={(e) => handleFilterChange('department', e.target.value)} 
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              >
                <option value="">All Departments</option>
                {options?.departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            {/* Filtre : Category */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Category</label>
              <select 
                value={filters.category} 
                onChange={(e) => handleFilterChange('category', e.target.value)} 
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              >
                <option value="">All Categories</option>
                {options?.categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Cost Range */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Monthly Cost (€)</label>
              <div className="flex items-center gap-2">
                <input 
                  type="number" placeholder="Min" value={filters.minCost}
                  onChange={(e) => handleFilterChange('minCost', e.target.value)}
                  className="w-1/2 p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <span className="text-gray-400">-</span>
                <input 
                  type="number" placeholder="Max" value={filters.maxCost}
                  onChange={(e) => handleFilterChange('maxCost', e.target.value)}
                  className="w-1/2 p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

          </div>
        </div>
      </aside>

      {/* ================= CONTENU PRINCIPAL ================= */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Tools Catalog</h1>
            <p className="text-sm text-gray-500">Manage and monitor all your organization's tools.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Add New Tool
          </button>
        </div>
        
        {isError && <ErrorState message="Impossible de charger le catalogue." onRetry={refetch} />}
        {!isError && <DetailedToolsTable tools={tools} isLoading={isLoading} />}
      </div>
      <AddToolModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}