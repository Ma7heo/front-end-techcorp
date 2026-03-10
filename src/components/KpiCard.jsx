import clsx from 'clsx';

export default function KpiCard({ title, value, subValue, trend, icon: Icon, iconClass, pillClass, progress }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
        <div className={clsx("p-2 rounded-lg text-white shadow-sm", iconClass)}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-slate-900">{value}</span>
        {subValue && <span className="text-gray-400 font-medium">{subValue}</span>}
      </div>

      {trend && (
        <div className="mt-4">
          <span className={clsx("text-xs font-semibold px-2.5 py-1 rounded-full", pillClass)}>
            {trend}
          </span>
        </div>
      )}

      {progress !== undefined && (
        <div className="mt-4 w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-emerald-500 h-1.5 rounded-full" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
}