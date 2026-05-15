import { HardDrive } from "lucide-react";
import { formatBytes } from "@/lib/utils/format";
interface StorageEntry { user_id: string; email: string; full_name?: string; storage_used: number; storage_limit: number; artifact_count: number; }
export default function StorageUsageTable({ entries }: { entries: StorageEntry[] }) {
  if (!entries || entries.length === 0) return <div className="text-center py-10 text-gray-500 text-sm">No storage data.</div>;
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="grid grid-cols-5 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide">
        <span className="col-span-2">User</span><span>Used</span><span>Limit</span><span>Usage</span>
      </div>
      <div className="divide-y divide-gray-800">
        {entries.map((e) => {
          const pct = Math.round((e.storage_used / e.storage_limit) * 100);
          return (
            <div key={e.user_id} className="grid grid-cols-5 px-4 py-3 items-center">
              <div className="col-span-2"><p className="text-sm text-white">{e.full_name || "—"}</p><p className="text-xs text-gray-500">{e.email}</p></div>
              <span className="text-sm text-gray-300">{formatBytes(e.storage_used)}</span>
              <span className="text-sm text-gray-400">{formatBytes(e.storage_limit)}</span>
              <div className="flex items-center gap-2"><div className="flex-1 bg-gray-800 rounded-full h-1.5"><div className={`h-1.5 rounded-full ${pct > 90 ? "bg-red-500" : pct > 70 ? "bg-yellow-500" : "bg-indigo-500"}`} style={{ width: `${pct}%` }} /></div><span className="text-xs text-gray-500 w-8">{pct}%</span></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
