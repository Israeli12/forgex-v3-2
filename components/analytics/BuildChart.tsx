"use client";
interface DataPoint { day: string; count: number; }
interface Props { data: DataPoint[]; }
export default function BuildChart({ data }: Props) {
  const maxCount = Math.max(...data.map((d) => d.count), 1);
  return (
    <div className="flex items-end gap-3 h-32">
      {data.map(({ day, count }) => (
        <div key={day} className="flex-1 flex flex-col items-center gap-2">
          <span className="text-xs text-gray-500">{count}</span>
          <div className="w-full bg-gray-800 rounded-t-md">
            <div className="bg-indigo-500 rounded-t-md transition-all" style={{ height: `${Math.max((count / maxCount) * 80, count > 0 ? 8 : 0)}px` }} />
          </div>
          <span className="text-xs text-gray-500">{day}</span>
        </div>
      ))}
    </div>
  );
}
