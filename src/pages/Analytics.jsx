import { useState } from 'react';
import { TrendingUp, Users, Filter, AlertTriangle, TrendingDown, Lightbulb} from 'lucide-react';
import { useAnalyticsData } from '../hooks/useAnalyticsData';
import KpiCard from '../components/KpiCard';
import KpiSkeleton from '../components/KpiSkeleton';
import ErrorState from '../components/ErrorState';
import SpendEvolutionChart from '../components/SpendEvolutionChart';
import DepartmentCostChart from '../components/DepartmentCostChart';
import TopToolsChart from '../components/TopToolsChart';
import ToolUsageRanking from '../components/ToolUsageRanking';
import UserAdoptionTable from '../components/UserAdoptionTable';
import DepartmentActivityChart from '../components/DepartmentActivityChart';
import GrowthTrendsChart from '../components/GrowthTrendsChart';
import { formatCurrency, formatCompactCurrency, formatPercentage } from '../utils/formatters';
import OptimizationAlerts from '../components/OptimizationAlerts';

export default function Analytics() {
  const [filters, setFilters] = useState({ department: 'All', timeRange: 'All' });
  
  const { data, isLoading, isError, refetch } = useAnalyticsData(filters);

  if (isError) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Analytics</h1>
          <p className="text-sm text-gray-500">Deep dive into your tools usage and cost optimization.</p>
        </div>
        <ErrorState message="Failed to load analytics data. Please check your connection." onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Analytics</h1>
          <p className="text-sm text-gray-500">Deep dive into your tools usage and cost optimization.</p>
        </div>

        {!isLoading && data && (
          <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 pl-2 pr-2 border-r border-gray-100 hidden sm:flex">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-slate-700">Filters</span>
            </div>
            
            <select 
              value={filters.timeRange}
              onChange={(e) => setFilters(prev => ({ ...prev, timeRange: e.target.value }))}
              className="text-sm border-none bg-transparent text-slate-700 focus:ring-0 cursor-pointer font-medium"
            >
              <option value="All">All Time</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="1y">Last Year</option>
            </select>

            <div className="w-px h-4 bg-gray-200"></div>

            <select 
              value={filters.department}
              onChange={(e) => setFilters(prev => ({ ...prev, department: e.target.value }))}
              className="text-sm border-none bg-transparent text-slate-700 focus:ring-0 cursor-pointer font-medium"
            >
              <option value="All">All Departments</option>
              {data.departments?.map(dept => (
                <option key={dept.id} value={dept.name}>{dept.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KpiSkeleton />
        </div>
      )}

      {!isLoading && data && (
        <>

        <section className="space-y-4 mb-8">
            <h2 className="text-lg font-bold text-slate-900">Insights & Optimization</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              <KpiCard 
                title="Unused Tools Warning"
                value={data.insights.unusedCount.toString()}
                subValue={` tools to archive`}
                trend={`${formatCurrency(data.insights.wastedSpend)}/mo wasted`}
                icon={AlertTriangle}
                iconClass="bg-gradient-to-br from-rose-400 to-rose-600"
                pillClass="bg-gradient-to-r from-rose-400 to-rose-500 text-white shadow-sm"
              />

              <KpiCard 
                title="Potential Savings ROI"
                value={`${data.insights.potentialSavingsPercent.toFixed(1)}%`}
                subValue={` of current budget`}
                trend="By archiving unused tools"
                icon={TrendingDown}
                iconClass="bg-gradient-to-br from-emerald-400 to-emerald-600"
                pillClass="bg-gradient-to-r from-emerald-400 to-emerald-500 text-white shadow-sm"
              />

              <KpiCard 
                title="Action Required"
                value="Clean Up"
                subValue=" unused items"
                trend="Filter & offboard to recover budget"
                icon={Lightbulb}
                iconClass="bg-gradient-to-br from-blue-400 to-blue-600"
                pillClass="bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-sm"
              />

            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-lg font-bold text-slate-900">Cost Analytics</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 items-start">
              <KpiCard 
                title="Budget Progress"
                value={formatCurrency(data.analytics.budget_overview.current_month_total)}
                subValue={`/${formatCompactCurrency(data.analytics.budget_overview.monthly_limit)}`}
                trend={formatPercentage(data.analytics.budget_overview.trend_percentage)}
                icon={TrendingUp}
                iconClass="bg-gradient-to-br from-emerald-400 to-emerald-600"
                pillClass="bg-gradient-to-r from-emerald-400 to-emerald-500 text-white shadow-sm"
                progress={parseFloat(data.analytics.budget_overview.budget_utilization)}
              />

              <div className="min-w-0 h-full"><SpendEvolutionChart data={data.charts.spendEvolution} /></div>
              <div className="min-w-0 h-full"><DepartmentCostChart data={data.charts.costByDepartment} /></div>
              <div className="min-w-0 h-full"><TopToolsChart data={data.charts.topExpensiveTools} /></div>
            </div>
          </section>

          <section className="space-y-6 pt-6 border-t border-gray-200">
            <h2 className="text-lg font-bold text-slate-900">Usage Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              <UserAdoptionTable tools={data.usage?.adoptionRates || []} totalUsers={data.analytics.cost_analytics.total_users} />
              <ToolUsageRanking title="Most Used Tools" tools={data.usage?.mostUsedTools || []} colorClass="bg-emerald-500" />
              <ToolUsageRanking title="Least Used Tools" tools={data.usage?.leastUsedTools || []} colorClass="bg-amber-500" isLeast={true} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start mt-6">
              <DepartmentActivityChart data={data.usage?.departmentActivity || []} />
              <GrowthTrendsChart data={data.usage?.growthTrends || []} />
            </div>
          </section>
        </>
      )}
    </div>
  );
}