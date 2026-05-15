import { getAdminStats } from "@/lib/admin/stats";
import { getRevenueSummary } from "@/lib/admin/billing";
import { Users, Hammer, FolderOpen, Package, DollarSign, Zap } from "lucide-react";
export default async function AdminDashboard() {
  const [stats, revenue] = await Promise.all([getAdminStats(), getRevenueSummary()]);
  const cards = [
    { label: "Total Users", value: stats.total_users, icon: <Users className="w-4 h-4 text-blue-400" /> },
    { label: "Total Projects", value: stats.total_projects, icon: <FolderOpen className="w-4 h-4 text-indigo-400" /> },
    { label: "Total Builds", value: stats.total_builds, icon: <Hammer className="w-4 h-4 text-purple-400" /> },
    { label: "Total Artifacts", value: stats.total_artifacts, icon: <Package className="w-4 h-4 text-orange-400" /> },
    { label: "Builds Today", value: stats.builds_today, icon: <Zap className="w-4 h-4 text-yellow-400" /> },
    { label: "MRR", value: `$${revenue.mrr}`, icon: <DollarSign className="w-4 h-4 text-green-400" /> },
  ];
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Admin Overview</h1><p className="text-gray-400 text-sm mt-1">Platform health and metrics</p></div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cards.map(({ label, value, icon }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">{label}</span>{icon}</div>
            <p className="text-2xl font-bold text-white">{value}</p>
          </div>
        ))}
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h2 className="font-semibold text-white mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-2">
          {[{ label: "Manage Users", href: "/admin/users" }, { label: "View All Builds", href: "/admin/builds" }, { label: "Announcements", href: "/admin/announcements" }, { label: "Audit Logs", href: "/admin/audit-logs" }].map(({ label, href }) => (
            <a key={href} href={href} className="block px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm text-gray-300 hover:text-white transition-colors">{label} →</a>
          ))}
        </div>
      </div>
    </div>
  );
}
