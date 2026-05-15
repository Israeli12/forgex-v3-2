interface ProgressProps { value: number; max?: number; className?: string; color?: string; }
export default function Progress({ value, max = 100, className = "", color = "bg-indigo-500" }: ProgressProps) {
  const pct = Math.min((value / max) * 100, 100);
  return <div className={`w-full bg-gray-800 rounded-full h-2 ${className}`}><div className={`${color} h-2 rounded-full transition-all`} style={{ width: `${pct}%` }} /></div>;
}
