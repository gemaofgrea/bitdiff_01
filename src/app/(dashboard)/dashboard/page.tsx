import { Activity, Users, CreditCard, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  const stats = [
    { label: "Total Revenue", value: "$45,231.89", change: "+20.1%", icon: DollarSign },
    { label: "Active Subscriptions", value: "+2,350", change: "+180.1%", icon: Users },
    { label: "Sales", value: "+12,234", change: "+19%", icon: CreditCard },
    { label: "Active Now", value: "+573", change: "+201 since last hour", icon: Activity },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-slate-500">Overview of key metrics and application performance.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="flex items-center justify-between pb-2">
                <span className="text-xs font-medium text-slate-500">{stat.label}</span>
                <Icon className="h-4 w-4 text-slate-400" />
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="mt-1 text-xs text-emerald-600">{stat.change}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

