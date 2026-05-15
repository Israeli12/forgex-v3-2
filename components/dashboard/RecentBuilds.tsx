import Link from "next/link";
import { formatRelative } from "@/lib/utils/format";
import { Hammer } from "lucide-react";
interface Build { id: string; build_type: string; status: string; triggered_at: string; projects?: { name: string } }
const statusStyle: Record<string, string> = { success: "bg-green-500/10 text-green-400", failed: "bg-red-500/10 text-red-400", building: "bg-yellow-500/10 text-yellow-400 animate-pulse", queued: "bg-blue-500/10 text-blue-400", pending: "bg-gray-700 text-gray-400" };
export default function RecentBuilds({ builds }: { builds: Build[] }) {
  if (!builds || builds.length === 0) return <div className="text-center py-8"><Hammer className="w-8 h-8 text-gray-700 mx-auto mb-2" /><p className="text-gray-500 text-sm">No builds yet</p></div>;
  return (
    <div className="space-y-2">
      {builds.map((build) => (
        <Link key={build.id} href={`/builds/${build.id}`} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors">
          <div><p className="text-sm font-medium text-white">{build.projects?.name} — {build.build_type?.toUpperCase()}</p><p className="text-xs text-gray-500">{formatRelative(build.triggered_at)}</p></div>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusStyle[build.status] || statusStyle.pending}`}>{build.status}</span>
        </Link>
      ))}
    </div>
  );
}
