import { formatDate } from "@/lib/utils/format";
interface AuditLog { id: string; action: string; resource_type: string; resource_id?: string; created_at: string; user?: { email: string; full_name?: string } }
const actionColor: Record<string, string> = { create: "text-green-400 bg-green-500/10", delete: "text-red-400 bg-red-500/10", update: "text-blue-400 bg-blue-500/10", login: "text-yellow-400 bg-yellow-500/10" };
export default function AuditLogTable({ logs }: { logs: AuditLog[] }) {
  if (!logs || logs.length === 0) return <div className="text-center py-10 text-gray-500 text-sm">No audit logs.</div>;
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="grid grid-cols-5 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide">
        <span>User</span><span>Action</span><span>Resource</span><span>ID</span><span>Time</span>
      </div>
      <div className="divide-y divide-gray-800">
        {logs.map((log) => {
          const colorClass = Object.entries(actionColor).find(([k]) => log.action.toLowerCase().includes(k))?.[1] || "text-gray-400 bg-gray-700";
          return (
            <div key={log.id} className="grid grid-cols-5 px-4 py-3 items-center hover:bg-gray-800/30 transition-colors">
              <div><p className="text-sm text-white">{log.user?.full_name || "—"}</p><p className="text-xs text-gray-500">{log.user?.email}</p></div>
              <span className={`text-xs px-2 py-0.5 rounded-full w-fit font-medium ${colorClass}`}>{log.action}</span>
              <span className="text-sm text-gray-400 capitalize">{log.resource_type}</span>
              <span className="text-xs text-gray-500 font-mono truncate">{log.resource_id?.slice(0, 8) || "—"}</span>
              <span className="text-xs text-gray-500">{formatDate(log.created_at)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
