interface Stats { totalBuilds: number; successRate: number; createdAt: string; storageUsed?: string; }
export default function ProjectStats({ stats }: { stats: Stats }) {
  const items = [
    { label: "Total Builds", value: stats.totalBuilds, color: "text-white" },
    { label: "Success Rate", value: `${stats.successRate}%`, color: stats.successRate >= 80 ? "text-green-400" : stats.successRate >= 50 ? "text-yellow-400" : "text-red-400" },
    { label: "Storage Used", value: stats.storageUsed || "—", color: "text-purple-400" },
    { label: "Created", value: stats.createdAt, color: "text-gray-300" },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map(({ label, value, color }) => (
        <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">{label}</p>
          <p className={`text-xl font-bold ${color}`}>{value}</p>
        </div>
      ))}
    </div>
  );
}
