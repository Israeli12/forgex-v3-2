interface Props { label: string; value: string | number; icon: React.ReactNode; color?: string; trend?: string; }
export default function StatsCard({ label, value, icon, color = "text-white", trend }: Props) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">{label}</span>{icon}</div>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      {trend && <p className="text-xs text-gray-600 mt-1">{trend}</p>}
    </div>
  );
}
