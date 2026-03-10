import { TrendingUp, Wrench, Building2, Users } from 'lucide-react';
import KpiCard from '../components/KpiCard';
import RecentTools from '../components/RecentTools';
import { useDashboardStats } from '../hooks/useDashboardStats';
import { formatCurrency, formatCompactCurrency, formatPercentage } from '../utils/formatters';

import KpiSkeleton from '../components/KpiSkeleton';
import ErrorState from '../components/ErrorState';

export default function Dashboard() {
  const { data, isLoading, isError, refetch } = useDashboardStats();

  if (isLoading) return <div className="p-4 text-gray-500">Chargement des métriques...</div>;
  if (isError) return <div className="p-4 text-red-500">Erreur lors du chargement des données.</div>;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Internal Tools Dashboard</h1>
        <p className="text-gray-500 text-sm">Monitor and manage your organization's software tools and expenses</p>
      </div>

      {/* GESTION DE L'ERREUR */}
      {isError && (
        <ErrorState 
          message="Impossible de récupérer les métriques du tableau de bord. Veuillez vérifier votre connexion au serveur." 
          onRetry={refetch} 
        />
      )}

      {/* GESTION DU CHARGEMENT (Skeletons) */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((index) => (
            <KpiSkeleton key={index} />
          ))}
        </div>
      )}

      {!isLoading && !isError && data && (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard 
          title="Monthly Budget"
          value={formatCurrency(data.analytics.budget_overview.current_month_total)}
          subValue={`/${formatCompactCurrency(data.analytics.budget_overview.monthly_limit)}`}
          trend={formatPercentage(data.analytics.budget_overview.trend_percentage)}
          icon={TrendingUp}
          iconClass="bg-gradient-to-br from-emerald-400 to-emerald-600"
          pillClass="bg-gradient-to-r from-emerald-400 to-emerald-500 text-white shadow-sm"
          progress={parseFloat(data.analytics.budget_overview.budget_utilization)}
        />
        
        {/* 2. Active Tools (Bleu) */}
        <KpiCard 
          title="Active Tools"
          value={data.activeToolsCount} 
          trend={data.analytics.kpi_trends.tools_change}
          icon={Wrench}
          iconClass="bg-gradient-to-br from-indigo-400 to-indigo-600"
          pillClass="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-sm"
        />
        
        {/* 3. Departments (Rouge/Orange) */}
        <KpiCard 
          title="Departments"
          value={data.departmentsCount}
          trend={data.analytics.kpi_trends.departments_change}
          icon={Building2}
          iconClass="bg-gradient-to-br from-orange-400 to-red-500"
          pillClass="bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-sm"
        />
        
        {/* 4. Cost/User (Rose) */}
        <KpiCard 
          title="Cost/User"
          value={`€${data.analytics.cost_analytics.cost_per_user}`}
          trend={data.analytics.kpi_trends.cost_per_user_change}
          icon={Users}
          iconClass="bg-gradient-to-br from-pink-400 to-rose-500"
          pillClass="bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-sm"
        />
      </div>
    )}

      {/* Le tableau */}
      <RecentTools />
    </div>
  );
}