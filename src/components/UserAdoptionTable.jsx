import { Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UserAdoptionTable({ tools = [], totalUsers = 1 }) {
  const navigate = useNavigate();
  
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm h-[260px] flex flex-col min-w-0">
      <div className="flex items-center gap-2 mb-3 shrink-0 border-b border-gray-100 pb-2">
        <Users className="w-4 h-4 text-gray-400" />
        <h3 className="text-sm font-bold text-slate-900">User Adoption by Tool</h3>
      </div>
      
      <div className="overflow-y-auto flex-1 pr-1 space-y-1">
        {tools.map(tool => (
          <div 
            key={tool.id} 
            onClick={() => navigate(`/tools?search=${encodeURIComponent(tool.name)}`)}
            className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-200 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2 overflow-hidden">
              {tool.icon ? (
                <img src={tool.icon} alt={tool.name} className="w-5 h-5 object-contain shrink-0" onError={(e) => e.target.style.display='none'} />
              ) : (
                <div className="w-5 h-5 rounded bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold shrink-0">{tool.name.charAt(0)}</div>
              )}
              <span className="text-xs font-medium text-slate-900 truncate">{tool.name}</span>
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs font-bold text-indigo-600">{tool.adoptionRate || 0}%</div>
              <div className="text-[10px] text-gray-500">{tool.users || 0}/{totalUsers} users</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}