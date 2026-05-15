import { Clock, Loader } from "lucide-react";
import { formatRelative } from "@/lib/utils/format";
interface QueueItem { id: string; build_type: string; branch: string; triggered_at: string; status: "pending" | "queued" }
export default function BuildQueue({ items }: { items: QueueItem[] }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-800 flex items-center gap-2">
        <Loader className="w-4 h-4 text-yellow-400 animate-spin" />
        <span className="text-sm font-medium text-white">Build Queue</span>
        <span className="text-xs bg-yellow-500/10 text-yellow-400 px-2 py-0.5 rounded-full ml-1">{items.length}</span>
      </div>
      <div className="divide-y divide-gray-800">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-gray-500" />
              <div>
                <p className="text-sm text-white uppercase">{item.build_type} • {item.branch}</p>
                <p className="text-xs text-gray-500">{formatRelative(item.triggered_at)}</p>
              </div>
            </div>
            <span className="text-xs text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full capitalize">{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
