import Link from "next/link";
import { formatRelative, formatDuration } from "@/lib/utils/format";
import { ExternalLink } from "lucide-react";
interface OversightBuild { id: string; status: string; build_type: string; triggered_at: string; duration_seconds?: number; user?: { email: string }; projects?: { name: string } }
const statusStyle: Record<string, string> = { success: "text-green-400 bg-green-500/10", failed: "text-red-400 bg-red-500/10", building: "text-yellow-400 bg-yellow-500/10", queued: "text-blue-400 bg-blue-500/10", pending: "text-gray-400 bg-gray-700" };
export default function BuildOversightTable({ builds }: { builds: OversightBuild[] }) {
  if (!builds || builds.length === 0) return <div className="text-center py-10 text-gray-500 text-sm">No builds.</div>;
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="grid grid-cols-5 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide">
        <span className="col-span-2">Build</span><span>User</span><span>Duration</span><span>Status</span>
      </div>
      <div className="divide-y divide-gray-800">
        {builds.map((b) => (
          <div key={b.id} className="grid grid-cols-5 px-4 py-3 items-center hover:bg-gray-800/30 transition-colors">
            <div className="col-span-2 flex items-center gap-2"><div><p className="text-sm text-white font-medium">{b.projects?.name} — {b.build_type?.toUpperCase()}</p><p className="text-xs text-gray-500">{formatRelative(b.triggered_at)}</p></div><Link href={`/admin/builds/${b.id}`} className="text-gray-600 hover:text-indigo-400 transition-colors"><ExternalLink className="w-3.5 h-3.5" /></Link></div>
            <span className="text-xs text-gray-400">{b.user?.email}</span>
            <span className="text-sm text-gray-400">{b.duration_seconds ? formatDuration(b.duration_seconds) : "—"}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium w-fit capitalize ${statusStyle[b.status] || statusStyle.pending}`}>{b.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
