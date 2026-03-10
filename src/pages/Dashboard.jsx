import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { TrendingUp, Wrench, Building2, Users } from 'lucide-react';
import KpiCard from '../components/KpiCard';

export default function Dashboard() {
  // On appelle les 3 API en même temps !
  const { data, isLoading, isError } = useQuery({
    queryKey: ['dashboard-kpis'],
    queryFn: async () => {
      // Promise.all permet de lancer les requêtes en parallèle. 
      // Le rendu ne se fera que quand les 3 seront terminées.
      const [analyticsRes, activeToolsRes, departmentsRes] = await Promise.all([
        axios.get('https://tt-jsonserver-01.alt-tools.tech/analytics'),
        axios.get('https://tt-jsonserver-01.alt-tools.tech/tools?status=active'),
        axios.get('https://tt-jsonserver-01.alt-tools.tech/departments')
      ]);

      // On retourne un objet bien propre avec toutes nos données compilées
      return {
        analytics: analyticsRes.data,
        activeToolsCount: activeToolsRes.data.length, // On compte le nombre d'outils actifs
        departmentsCount: departmentsRes.data.length  // On compte le nombre de départements
      };
    }
  });

  if (isLoading) return <div className="p-4 text-gray-500">Chargement des métriques...</div>;
  if (isError) return <div className="p-4 text-red-500">Erreur lors du chargement des données.</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Internal Tools Dashboard</h1>
        <p className="text-gray-500 text-sm">Monitor and manage your organization's software tools and expenses</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* 1. Monthly Budget (via /analytics) */}
        <KpiCard 
          title="Monthly Budget"
          value={`€${data.analytics.budget_overview.current_month_total.toLocaleString()}`}
          subValue={`/€${(data.analytics.budget_overview.monthly_limit / 1000)}k`}
          trend={`${data.analytics.budget_overview.trend_percentage.replace('.0', '')}%`}          icon={TrendingUp}
          iconClass="bg-emerald-500"
          pillClass="bg-emerald-500 text-emerald-100"
        />
        
        {/* 2. Active Tools (via /tools?status=active) */}
        <KpiCard 
          title="Active Tools"
          value={data.activeToolsCount} 
          trend={data.analytics.kpi_trends.tools_change}
          icon={Wrench}
          iconClass="bg-indigo-500"
          pillClass="bg-indigo-500 text-indigo-100"
        />
        
        {/* 3. Departments (via /departments) */}
        <KpiCard 
          title="Departments"
          value={data.departmentsCount}
          trend={data.analytics.kpi_trends.departments_change}
          icon={Building2}
          iconClass="bg-orange-500"
          pillClass="bg-orange-500 text-orange-100"
        />
        
        {/* 4. Cost/User (via /analytics) */}
        <KpiCard 
          title="Cost/User"
          value={`€${data.analytics.cost_analytics.cost_per_user}`}
          trend={data.analytics.kpi_trends.cost_per_user_change}
          icon={Users}
          iconClass="bg-pink-500"
          pillClass="bg-pink-500 text-pink-100"
        />
      </div>

      {/* Le tableau */}
    </div>
  );
}