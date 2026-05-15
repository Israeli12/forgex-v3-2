interface Props { label: string; value: string | number; icon: React.ReactNode; trend?: { value: number; up: boolean }; }
export default function AdminStatsCard({ label, value, icon, trend }: Props) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">{icon}<span className="text-xs text-gray-500">{label}</span></div>
      <p className="text-2xl font-bold text-white mb-1">{value}</p>
      {trend && <p className={`text-xs ${trend.up ? "text-green-400" : "text-red-400"}`}>{trend.up ? "↑" : "↓"} {Math.abs(trend.value)}% vs last month</p>}
    </div>
  );
}
