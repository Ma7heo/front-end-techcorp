import { TrendingUp } from 'lucide-react';
import { useAnalyticsData } from '../hooks/useAnalyticsData';
import KpiCard from '../components/KpiCard';
import KpiSkeleton from '../components/KpiSkeleton';
import ErrorState from '../components/ErrorState';
import SpendEvolutionChart from '../components/SpendEvolutionChart';
import { formatCurrency, formatCompactCurrency, formatPercentage } from '../utils/formatters';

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
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4">Cost Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KpiSkeleton />
          </div>
        </section>
      )}

      {!isLoading && data && (
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4">Cost Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
          </div>

          <SpendEvolutionChart data={data.charts.spendEvolution} />
        </section>
      )}
    </div>
  );
}