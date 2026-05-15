interface RevenueDay { date: string; revenue: number; }
export default function RevenueChart({ data }: { data: RevenueDay[] }) {
  const max = Math.max(...data.map((d) => d.revenue), 1);
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h2 className="font-semibold text-white mb-6">Revenue — Last 30 Days</h2>
      <div className="flex items-end gap-1.5 h-32">
        {data.map(({ date, revenue }) => (
          <div key={date} className="flex-1 flex flex-col items-center gap-1 group relative">
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 text-xs text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">${revenue}</div>
            <div className="w-full bg-gray-800 rounded-t-sm hover:bg-gray-700 transition-colors" style={{ height: `${Math.max((revenue / max) * 100, revenue > 0 ? 4 : 0)}%` }} />
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-600 mt-2">
        <span>{data[0]?.date}</span><span>{data[data.length - 1]?.date}</span>
      </div>
    </div>
  );
}
