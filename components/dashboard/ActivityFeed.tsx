import { formatRelative } from "@/lib/utils/format";
import { CheckCircle, XCircle, FolderOpen, Key, Zap } from "lucide-react";
type ActivityType = "build_success" | "build_failed" | "project_created" | "api_key_created" | "upgraded";
interface Activity { id: string; type: ActivityType; message: string; created_at: string; }
const icons: Record<ActivityType, any> = { build_success: CheckCircle, build_failed: XCircle, project_created: FolderOpen, api_key_created: Key, upgraded: Zap };
const colors: Record<ActivityType, string> = { build_success: "text-green-400 bg-green-500/10", build_failed: "text-red-400 bg-red-500/10", project_created: "text-indigo-400 bg-indigo-500/10", api_key_created: "text-yellow-400 bg-yellow-500/10", upgraded: "text-purple-400 bg-purple-500/10" };
export default function ActivityFeed({ activities }: { activities: Activity[] }) {
  if (!activities || activities.length === 0) return <div className="text-center py-8 text-gray-500 text-sm">No recent activity.</div>;
  return (
    <div className="space-y-3">
      {activities.map((a) => {
        const Icon = icons[a.type] || Zap; const color = colors[a.type] || "text-gray-400 bg-gray-800";
        return (
          <div key={a.id} className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${color}`}><Icon className="w-3.5 h-3.5" /></div>
            <div className="flex-1 min-w-0"><p className="text-sm text-white truncate">{a.message}</p><p className="text-xs text-gray-500">{formatRelative(a.created_at)}</p></div>
          </div>
        );
      })}
    </div>
  );
}
