import { getRevenueSummary } from "@/lib/admin/billing";
import RevenueChart from "@/components/admin/RevenueChart";
import { DollarSign, TrendingUp, Users } from "lucide-react";

export default async function AdminBillingPage() {
  const revenue = await getRevenueSummary();

  const stats = [
    { label: "MRR", value: `$${revenue.mrr}`, icon: <DollarSign className="w-4 h-4 text-green-400" /> },
    { label: "ARR", value: `$${(revenue.mrr * 12).toLocaleString()}`, icon: <TrendingUp className="w-4 h-4 text-indigo-400" /> },
    { label: "Paying Users", value: revenue.paying_users || 0, icon: <Users className="w-4 h-4 text-purple-400" /> },
  ];

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Billing Overview</h1><p className="text-gray-400 text-sm mt-1">Revenue and subscription metrics</p></div>
      <div className="grid grid-cols-3 gap-4">
        {stats.map(({ label, value, icon }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">{label}</span>{icon}</div>
            <p className="text-2xl font-bold text-white">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[{ plan: "Free", count: revenue.free_users || 0, color: "text-gray-400" }, { plan: "Pro", count: revenue.pro_users || 0, color: "text-indigo-400" }, { plan: "Team", count: revenue.team_users || 0, color: "text-purple-400" }].map(({ plan, count, color }) => (
          <div key={plan} className="bg-gray-900 border border-gray-800 rounded-xl p-4"><p className="text-xs text-gray-500 mb-1">{plan} Users</p><p className={`text-2xl font-bold ${color}`}>{count}</p></div>
        ))}
      </div>
      {revenue.daily && <RevenueChart data={revenue.daily} />}
    </div>
  );
}
