import { CheckCircle, XCircle, Clock, Loader, Circle } from "lucide-react";
import { formatDate } from "@/lib/utils/format";
interface Build { id: string; status: string; build_type: string; branch: string; triggered_at: string; started_at?: string; finished_at?: string; }
const icons: Record<string, any> = { success: CheckCircle, failed: XCircle, building: Loader, queued: Clock, pending: Circle, cancelled: Circle };
const colors: Record<string, string> = { success: "text-green-400", failed: "text-red-400", building: "text-yellow-400 animate-spin", queued: "text-blue-400", pending: "text-gray-500", cancelled: "text-gray-500" };
export default function BuildTimeline({ builds }: { builds: Build[] }) {
  return (
    <div className="relative pl-6">
      <div className="absolute left-2 top-0 bottom-0 w-px bg-gray-800" />
      <div className="space-y-5">
        {builds.map((build) => {
          const Icon = icons[build.status] || Circle;
          return (
            <div key={build.id} className="relative">
              <div className={`absolute -left-4 top-0.5 w-4 h-4 rounded-full bg-gray-950 flex items-center justify-center ${colors[build.status]}`}>
                <Icon className={`w-3.5 h-3.5 ${build.status === "building" ? "animate-spin" : ""}`} />
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 hover:border-indigo-500/30 transition-colors">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white uppercase">{build.build_type} — {build.branch}</p>
                  <span className="text-xs text-gray-500">{formatDate(build.triggered_at)}</span>
                </div>
                <p className={`text-xs mt-1 capitalize ${colors[build.status].replace("animate-spin", "")}`}>{build.status}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
