import { formatBytes } from "@/lib/utils/format";
interface Props { storageUsed: number; storageLimit: number; artifactCount: number; }
export default function StorageUsageChart({ storageUsed, storageLimit, artifactCount }: Props) {
  const pct = Math.min((storageUsed / storageLimit) * 100, 100);
  const color = pct > 90 ? "bg-red-500" : pct > 70 ? "bg-yellow-500" : "bg-purple-500";
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h2 className="font-semibold text-white mb-4">Storage Usage</h2>
      <div className="flex items-end gap-2 mb-4">
        <p className="text-3xl font-bold text-white">{formatBytes(storageUsed)}</p>
        <p className="text-gray-500 text-sm mb-1">/ {formatBytes(storageLimit)}</p>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-3 mb-3"><div className={`${color} h-3 rounded-full transition-all`} style={{ width: `${pct}%` }} /></div>
      <div className="flex justify-between text-xs text-gray-500"><span>{pct.toFixed(0)}% used</span><span>{artifactCount} artifacts</span></div>
    </div>
  );
}
