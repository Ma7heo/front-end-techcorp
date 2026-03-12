import { TrendingUp, TrendingDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ToolUsageRanking({ title, tools = [], colorClass, isLeast }) {
  const Icon = isLeast ? TrendingDown : TrendingUp;
  const navigate = useNavigate();
  
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm h-[260px] flex flex-col">
      <div className="flex items-center gap-2 mb-3 shrink-0 border-b border-gray-100 pb-2">
        <Icon className="w-4 h-4 text-gray-400" />
        <h3 className="text-sm font-bold text-slate-900">{title}</h3>
      </div>
      
      <div className="space-y-3 flex-1 overflow-y-auto pr-1">
        {tools.map((tool, index) => (
          <div key={tool.id || index}
          onClick={() => navigate(`/tools?search=${encodeURIComponent(tool.name)}`)}
          className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
            <div className="w-7 h-7 rounded-md bg-gray-50 flex items-center justify-center shrink-0 border border-gray-200 overflow-hidden">
              {tool.icon ? (
                <img src={tool.icon} alt={tool.name} className="w-full h-full object-contain p-1" onError={(e) => e.target.style.display='none'} />
              ) : (
                <span className="text-indigo-600 font-bold text-[10px]">{tool.name.charAt(0)}</span>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-slate-900 truncate">{tool.name}</span>
                <span className="text-[10px] font-medium text-gray-500">{tool.users} users</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full rounded-full ${colorClass}`} 
                  style={{ width: `${tool.adoptionRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}