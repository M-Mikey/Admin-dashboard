import { DollarSign, TrendingUp, Users as UsersIcon, Activity } from "lucide-react";
import { KpiCard } from "@/features/dashboard/KpiCard";
import { RevenueChart } from "@/features/dashboard/RevenueChart";
import { TrafficChart } from "@/features/dashboard/TrafficChart";
import { mockKpis, mockRevenue, mockTrafficSources } from "@/services/mockData";

const icons = [DollarSign, UsersIcon, TrendingUp, Activity];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Welcome back. Here's what's happening today.</p>
      </header>

      <section aria-label="Key performance indicators" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {mockKpis.map((kpi, i) => (
          <KpiCard key={kpi.label} {...kpi} icon={icons[i]} />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <RevenueChart data={mockRevenue} />
        </div>
        <div className="lg:col-span-2">
          <TrafficChart data={mockTrafficSources} />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
