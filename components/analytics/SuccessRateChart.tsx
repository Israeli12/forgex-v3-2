interface Props { success: number; failed: number; other: number; }
export default function SuccessRateChart({ success, failed, other }: Props) {
  const total = success + failed + other || 1;
  const successPct = (success / total) * 100;
  const failedPct = (failed / total) * 100;
  const otherPct = (other / total) * 100;
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h2 className="font-semibold text-white mb-4">Build Results</h2>
      <div className="flex rounded-full overflow-hidden h-4 mb-4">
        <div className="bg-green-500 transition-all" style={{ width: `${successPct}%` }} />
        <div className="bg-red-500 transition-all" style={{ width: `${failedPct}%` }} />
        <div className="bg-gray-700 transition-all" style={{ width: `${otherPct}%` }} />
      </div>
      <div className="space-y-2">
        {[{ label: "Success", count: success, color: "bg-green-500", pct: successPct }, { label: "Failed", count: failed, color: "bg-red-500", pct: failedPct }, { label: "Other", count: other, color: "bg-gray-500", pct: otherPct }].map(({ label, count, color, pct }) => (
          <div key={label} className="flex items-center gap-2 text-sm"><div className={`w-2.5 h-2.5 rounded-sm ${color}`} /><span className="text-gray-300 flex-1">{label}</span><span className="text-gray-500">{count} ({pct.toFixed(0)}%)</span></div>
        ))}
      </div>
    </div>
  );
}
