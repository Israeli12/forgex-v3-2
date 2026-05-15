import { Package, FileArchive, Info } from "lucide-react";
import { formatBytes, formatDate } from "@/lib/utils/format";
import ArtifactBadge from "./ArtifactBadge";
interface Artifact { id: string; file_name: string; file_size?: number; type: string; download_url: string; created_at: string; expires_at?: string; }
export default function ArtifactPreview({ artifact }: { artifact: Artifact }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-indigo-600/20 rounded-xl flex items-center justify-center"><Package className="w-7 h-7 text-indigo-400" /></div>
        <div><p className="font-semibold text-white">{artifact.file_name}</p><div className="mt-1"><ArtifactBadge type={artifact.type} size={formatBytes(artifact.file_size || 0)} /></div></div>
      </div>
      <div className="space-y-2">
        {[{ label: "Size", value: formatBytes(artifact.file_size || 0), icon: FileArchive }, { label: "Created", value: formatDate(artifact.created_at), icon: Info }].map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center gap-2 text-sm"><Icon className="w-4 h-4 text-gray-500" /><span className="text-gray-400">{label}:</span><span className="text-white">{value}</span></div>
        ))}
        {artifact.expires_at && <p className="text-xs text-yellow-500/70 flex items-center gap-1"><Info className="w-3 h-3" />Expires {formatDate(artifact.expires_at)}</p>}
      </div>
    </div>
  );
}
