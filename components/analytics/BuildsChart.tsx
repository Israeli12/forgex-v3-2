interface DayData { day: string; count: number; }
export default function BuildsChart({ data, title = "Builds" }: { data: DayData[]; title?: string }) {
  const max = Math.max(...data.map((d) => d.count), 1);
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h2 className="font-semibold text-white mb-6">{title}</h2>
      <div className="flex items-end gap-2 h-28">
        {data.map(({ day, count }) => (
          <div key={day} className="flex-1 flex flex-col items-center gap-1 group relative">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-800 text-xs text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10">{count}</div>
            <div className="w-full bg-indigo-500 rounded-t-md hover:bg-indigo-400 transition-colors" style={{ height: `${Math.max((count / max) * 90, count > 0 ? 6 : 0)}%` }} />
            <span className="text-xs text-gray-600">{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
