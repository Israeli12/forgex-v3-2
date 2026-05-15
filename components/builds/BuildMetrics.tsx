interface Build { status: string; duration_seconds?: number; build_type: string; }
interface Props { builds: Build[] }
export default function BuildMetrics({ builds }: Props) {
  const total = builds.length;
  const success = builds.filter((b) => b.status === "success").length;
  const failed = builds.filter((b) => b.status === "failed").length;
  const successRate = total > 0 ? Math.round((success / total) * 100) : 0;
  const durations = builds.filter((b) => b.duration_seconds).map((b) => b.duration_seconds!);
  const avgDuration = durations.length > 0 ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length) : 0;
  const metrics = [
    { label: "Total", value: total, color: "text-white" },
    { label: "Success Rate", value: `${successRate}%`, color: "text-green-400" },
    { label: "Failed", value: failed, color: "text-red-400" },
    { label: "Avg Time", value: avgDuration > 0 ? `${avgDuration}s` : "—", color: "text-indigo-400" },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {metrics.map(({ label, value, color }) => (
        <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">{label}</p>
          <p className={`text-xl font-bold ${color}`}>{value}</p>
        </div>
      ))}
    </div>
  );
}
