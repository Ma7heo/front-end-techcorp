import { X, ExternalLink, Calendar, Users, Building2, Tag } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';

export default function ToolDetailsModal({ tool, isOpen, onClose }) {
  if (!isOpen || !tool) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-[slide-up_0.2s_ease-out]">
        
        <div className="px-6 py-6 border-b border-gray-100 bg-gray-50/50 relative">
          <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-white shadow-sm border border-gray-200 flex items-center justify-center overflow-hidden p-2">
              {tool.icon_url ? (
                <img src={tool.icon_url} alt={tool.name} className="w-full h-full object-contain" />
              ) : (
                <span className="text-2xl font-bold text-indigo-600">{tool.name.charAt(0)}</span>
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{tool.name}</h2>
              <p className="text-sm text-gray-500">{tool.vendor || 'Unknown Vendor'}</p>
            </div>
            <div className="ml-auto mr-8">
              <StatusBadge status={tool.status} />
            </div>
          </div>
        </div>

        <div className="p-6 grid grid-cols-2 gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold uppercase tracking-wider">
              <Tag className="w-3 h-3" /> Category
            </div>
            <p className="text-sm font-medium text-slate-700">{tool.category || 'N/A'}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold uppercase tracking-wider">
              <Building2 className="w-3 h-3" /> Department
            </div>
            <p className="text-sm font-medium text-slate-700">{tool.owner_department || 'N/A'}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold uppercase tracking-wider">
              <Users className="w-3 h-3" /> Active Users
            </div>
            <p className="text-sm font-medium text-slate-700">{tool.active_users_count || 0} users</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold uppercase tracking-wider">
              <Calendar className="w-3 h-3" /> Last Update
            </div>
            <p className="text-sm font-medium text-slate-700">{formatDate(tool.updated_at)}</p>
          </div>


          <div className="col-span-2 p-4 bg-indigo-50 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wider mb-1">Monthly Cost</p>
              <p className="text-2xl font-bold text-indigo-900">{formatCurrency(tool.monthly_cost)}</p>
            </div>
            {tool.website_url && (
              <a 
                href={tool.website_url} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white text-indigo-600 rounded-lg shadow-sm text-sm font-bold hover:bg-indigo-50 transition-colors"
              >
                Visit Website <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>


        <div className="px-6 py-4 bg-gray-50 text-right border-t border-gray-100">
          <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 transition-colors">
            Close details
          </button>
        </div>
      </div>
    </div>
  );
}