import Link from "next/link";
import { formatRelative, formatDuration } from "@/lib/utils/format";
import { Hammer, Clock } from "lucide-react";

interface Build { id: string; build_type: string; status: string; branch: string; triggered_at: string; duration_seconds?: number; projects?: { name: string } }
const statusStyle: Record<string, string> = {
  success: "bg-green-500/10 text-green-400",
  failed: "bg-red-500/10 text-red-400",
  building: "bg-yellow-500/10 text-yellow-400",
  queued: "bg-blue-500/10 text-blue-400",
  pending: "bg-gray-700 text-gray-400",
  cancelled: "bg-gray-700 text-gray-400",
};
export default function BuildCard({ build }: { build: Build }) {
  return (
    <Link href={`/builds/${build.id}`} className="flex items-center justify-between p-4 bg-gray-900 border border-gray-800 hover:border-indigo-500/40 rounded-xl transition-all group">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-indigo-600/20 transition-colors">
          <Hammer className="w-4 h-4 text-gray-400 group-hover:text-indigo-400 transition-colors" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">{build.projects?.name || "Build"} — {build.build_type?.toUpperCase()}</p>
          <p className="text-xs text-gray-500 flex items-center gap-1"><Clock className="w-3 h-3" />{formatRelative(build.triggered_at)} {build.branch && `• ${build.branch}`}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {build.duration_seconds && <span className="text-xs text-gray-500">{formatDuration(build.duration_seconds)}</span>}
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${statusStyle[build.status] || statusStyle.pending}`}>{build.status}</span>
      </div>
    </Link>
  );
}
