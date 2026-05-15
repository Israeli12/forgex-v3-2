import { Github } from "lucide-react";
interface Props { used: number; total: number; resetAt?: string; }
export default function GitHubQuotaBar({ used, total, resetAt }: Props) {
  const pct = Math.round((used / total) * 100);
  const color = pct > 90 ? "bg-red-500" : pct > 70 ? "bg-yellow-500" : "bg-green-500";
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-3"><div className="flex items-center gap-2"><Github className="w-4 h-4 text-gray-400" /><span className="text-sm font-medium text-white">GitHub Actions Quota</span></div><span className="text-sm text-gray-400">{used.toLocaleString()} / {total.toLocaleString()}</span></div>
      <div className="w-full bg-gray-800 rounded-full h-2 mb-2"><div className={`${color} h-2 rounded-full transition-all`} style={{ width: `${pct}%` }} /></div>
      <div className="flex justify-between text-xs text-gray-500"><span>{pct}% used</span>{resetAt && <span>Resets {resetAt}</span>}</div>
    </div>
  );
}
