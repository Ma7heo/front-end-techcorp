import { useState, useEffect } from 'react';
import { Filter, Plus, Search, XCircle } from 'lucide-react';
import { useAllTools, useFilterOptions } from '../hooks/useTools';
import ErrorState from '../components/ErrorState';
import DetailedToolsTable from '../components/DetailedToolsTable';
import AddToolModal from '../components/AddToolModal';
import { useSearchParams } from 'react-router-dom';

export default function Tools() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [filters, setFilters] = useState({
    status: '', department: '', category: '', minCost: '', maxCost: ''
  });
  
  const combinedFilters = { 
    ...filters, 
    search: searchParams.get('search') || '' 
  };
  
  const { data: tools, isLoading, isError, refetch } = useAllTools(combinedFilters);
  const { data: options } = useFilterOptions();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({status: '', department: '', category: '', minCost: '', maxCost: '' });
    setSearchParams({});
  };

  const activeFiltersCount = Object.values(filters).filter(val => val !== '').length + (combinedFilters.search ? 1 : 0);
  
  useEffect(() => {
    const handleClearEvent = () => {
      clearFilters();
    };
    
    window.addEventListener('clear-filters', handleClearEvent);
    return () => window.removeEventListener('clear-filters', handleClearEvent);
  }, [setSearchParams]);

  return (
    <div className="space-y-6">
      
      {/* HEADER & FILTRES */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Tools Catalog</h1>
          <p className="text-sm text-gray-500">Manage and monitor all your organization's tools.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          
          <div className="flex flex-wrap items-center gap-2 bg-white py-2 px-3 rounded-xl border border-gray-200 shadow-sm">
            
            <div className="flex items-center gap-2 pr-2 border-r border-gray-100 hidden sm:flex">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-slate-700">Filters</span>
              {activeFiltersCount > 0 && (
                <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-1.5 py-0.5 rounded-full">{activeFiltersCount}</span>
              )}
            </div>

            {/* Status */}
            <select 
              value={filters.status} 
              onChange={(e) => handleFilterChange('status', e.target.value)} 
              className="text-sm border-none bg-transparent text-slate-700 focus:ring-0 cursor-pointer font-medium"
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="expiring">Expiring</option>
              <option value="unused">Unused</option>
            </select>

            <div className="w-px h-4 bg-gray-200 hidden sm:block"></div>

            {/* Department */}
            <select 
              value={filters.department} 
              onChange={(e) => handleFilterChange('department', e.target.value)} 
              className="text-sm border-none bg-transparent text-slate-700 focus:ring-0 cursor-pointer font-medium"
            >
              <option value="">All Departments</option>
              {options?.departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>

            <div className="w-px h-4 bg-gray-200 hidden sm:block"></div>

            {/* Category */}
            <select 
              value={filters.category} 
              onChange={(e) => handleFilterChange('category', e.target.value)} 
              className="text-sm border-none bg-transparent text-slate-700 focus:ring-0 cursor-pointer font-medium max-w-[140px] truncate"
            >
              <option value="">All Categories</option>
              {options?.categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <div className="w-px h-4 bg-gray-200 hidden sm:block"></div>

            {/* Cost Range */}
            <div className="flex items-center gap-1 px-1">
              <span className="text-xs font-medium text-gray-400">€</span>
              <input 
                type="number" placeholder="Min" value={filters.minCost}
                onChange={(e) => handleFilterChange('minCost', e.target.value)}
                className="w-14 text-sm bg-transparent border-none focus:ring-0 p-0 text-slate-700 placeholder-gray-400"
              />
              <span className="text-gray-400 text-xs">-</span>
              <input 
                type="number" placeholder="Max" value={filters.maxCost}
                onChange={(e) => handleFilterChange('maxCost', e.target.value)}
                className="w-14 text-sm bg-transparent border-none focus:ring-0 p-0 text-slate-700 placeholder-gray-400"
              />
            </div>

            {activeFiltersCount > 0 && (
              <>
                <div className="w-px h-4 bg-gray-200 hidden sm:block"></div>
                <button onClick={clearFilters} className="p-1 text-gray-400 hover:text-rose-500 transition-colors" title="Clear all filters">
                  <XCircle className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add New Tool
          </button>
          
        </div>
      </div>

      {/* CONTENU PRINCIPAL */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden min-h-[500px]">
        {isError ? (
          <ErrorState message="Impossible de charger le catalogue." onRetry={refetch} />
        ) : (
          <DetailedToolsTable tools={tools} isLoading={isLoading} />
        )}
      </div>

      <AddToolModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}