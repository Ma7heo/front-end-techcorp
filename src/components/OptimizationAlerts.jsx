import { AlertTriangle, Lightbulb, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export default function OptimizationAlerts({ insights }) {
  if (!insights || insights.unusedCount === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      <div className="bg-white rounded-xl border border-rose-200 p-5 shadow-sm flex items-start gap-4">
        <div className="p-3 bg-rose-50 text-rose-600 rounded-lg shrink-0">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-sm">Unused Tools Warning</h3>
          <p className="text-xs text-gray-500 mt-1 mb-2">
            You are paying for <span className="font-bold text-slate-700">{insights.unusedCount} unused tools</span> (including {insights.topWastedTools.join(', ')}).
          </p>
          <div className="text-lg font-bold text-rose-600">{formatCurrency(insights.wastedSpend)}<span className="text-xs font-normal text-gray-500"> /month wasted</span></div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-emerald-200 p-5 shadow-sm flex items-start gap-4">
        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
          <TrendingDown className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-sm">Cost Optimization ROI</h3>
          <p className="text-xs text-gray-500 mt-1 mb-2">
            Archiving all unused tools would reduce your current monthly spend by:
          </p>
          <div className="text-lg font-bold text-emerald-600">{insights.potentialSavingsPercent.toFixed(1)}% <span className="text-xs font-normal text-gray-500">savings</span></div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm flex items-start gap-4">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg shrink-0">
          <Lightbulb className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-sm">Action Required</h3>
          <p className="text-xs text-gray-500 mt-1">
            Review the tools list, filter by "Unused" status, and initiate offboarding for the top expensive items to recover budget.
          </p>
        </div>
      </div>

    </div>
  );
}