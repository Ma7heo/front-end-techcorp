import { useState } from 'react';
import { Filter, Plus } from 'lucide-react';
import { useAllTools } from '../hooks/useTools';
import ErrorState from '../components/ErrorState';
import DetailedToolsTable from '../components/DetailedToolsTable';

export default function Tools() {
  const [filters, setFilters] = useState({});
  
  const { data: tools, isLoading, isError, refetch } = useAllTools(filters);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      
      <aside className="w-full md:w-64 shrink-0">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm sticky top-6">
          <div className="flex items-center gap-2 mb-6">
            <Filter className="w-5 h-5 text-gray-500" />
            <h2 className="font-bold text-slate-900">Filters</h2>
          </div>
          
          <div className="text-sm text-gray-500 p-4 bg-gray-50 rounded-lg border border-gray-100 border-dashed">
            Les filtres
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Tools Catalog</h1>
            <p className="text-sm text-gray-500">Manage and monitor all your organization's tools.</p>
          </div>
          
          <button className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            Add New Tool
          </button>
        </div>

        {isError && (
          <ErrorState 
            message="Impossible de charger le catalogue d'outils." 
            onRetry={refetch} 
          />
        )}

        {!isError && (
          <DetailedToolsTable tools={tools} isLoading={isLoading} />
        )}
        
      </div>
    </div>
  );
}