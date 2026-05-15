interface Props { label: string; used: number; total: number; unit?: string; color?: string; }
export default function UsageBar({ label, used, total, unit = "", color = "bg-indigo-500" }: Props) {
  const pct = Math.min((used / total) * 100, 100);
  const overColor = pct > 90 ? "bg-red-500" : pct > 70 ? "bg-yellow-500" : color;
  return (
    <div>
      <div className="flex justify-between text-sm mb-2"><span className="text-gray-300">{label}</span><span className="text-gray-500">{used}{unit} / {total}{unit}</span></div>
      <div className="w-full bg-gray-800 rounded-full h-2"><div className={`${overColor} h-2 rounded-full transition-all`} style={{ width: `${pct}%` }} /></div>
      <p className="text-xs text-gray-600 mt-1">{pct.toFixed(0)}% used</p>
    </div>
  );
}
