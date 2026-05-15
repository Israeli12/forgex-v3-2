import { Package, Download } from "lucide-react";
import { formatBytes, formatRelative } from "@/lib/utils/format";
interface Artifact { id: string; file_name: string; file_size?: number; type: string; download_url: string; created_at: string; projects?: { name: string } }
export default function ArtifactCard({ artifact }: { artifact: Artifact }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-4 hover:border-indigo-500/30 transition-colors">
      <div className="w-10 h-10 bg-indigo-600/20 rounded-lg flex items-center justify-center shrink-0"><Package className="w-5 h-5 text-indigo-400" /></div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{artifact.file_name}</p>
        <p className="text-xs text-gray-500">{artifact.projects?.name} • {artifact.type?.toUpperCase()} • {formatBytes(artifact.file_size || 0)} • {formatRelative(artifact.created_at)}</p>
      </div>
      <a href={artifact.download_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors shrink-0"><Download className="w-3 h-3" />Download</a>
    </div>
  );
}
