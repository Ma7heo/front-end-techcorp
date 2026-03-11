import { TrendingUp, Users } from 'lucide-react';
import { useAnalyticsData } from '../hooks/useAnalyticsData';
import KpiCard from '../components/KpiCard';
import KpiSkeleton from '../components/KpiSkeleton';
import ErrorState from '../components/ErrorState';
import SpendEvolutionChart from '../components/SpendEvolutionChart';
import DepartmentCostChart from '../components/DepartmentCostChart';
import TopToolsChart from '../components/TopToolsChart';
import { formatCurrency, formatCompactCurrency, formatPercentage } from '../utils/formatters';
import ToolUsageRanking from '../components/ToolUsageRanking';
import UserAdoptionTable from '../components/UserAdoptionTable';
import DepartmentActivityChart from '../components/DepartmentActivityChart';
import GrowthTrendsChart from '../components/GrowthTrendsChart';


export default function Analytics() {
  const { data, isLoading, isError, refetch } = useAnalyticsData();

  if (isError) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Analytics</h1>
          <p className="text-sm text-gray-500">Deep dive into your tools usage and cost optimization.</p>
        </div>
        <ErrorState 
          message="Failed to load analytics data. Please check your connection." 
          onRetry={refetch} 
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Analytics</h1>
        <p className="text-sm text-gray-500">Deep dive into your tools usage and cost optimization.</p>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KpiSkeleton />
        </div>
      )}

      {!isLoading && data && (
        <>
        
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

              <SpendEvolutionChart data={data.charts.spendEvolution} />
              <DepartmentCostChart data={data.charts.costByDepartment} />
              <TopToolsChart data={data.charts.topExpensiveTools} />
            </div>
          </section>

          <section className="space-y-6 pt-6 border-t border-gray-200">
            <h2 className="text-lg font-bold text-slate-900">Usage Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              
              <UserAdoptionTable 
                tools={data.usage.adoptionRates} 
                totalUsers={data.analytics.cost_analytics.total_users} 
              />

              <ToolUsageRanking 
                title="Most Used Tools" 
                tools={data.usage.mostUsedTools} 
                colorClass="bg-emerald-500" 
              />
              
              <ToolUsageRanking 
                title="Least Used Tools" 
                tools={data.usage.leastUsedTools} 
                colorClass="bg-amber-500"
                isLeast={true}
              />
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