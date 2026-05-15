import { Package } from "lucide-react";
interface Props { type: string; size?: string; }
const typeColor: Record<string, string> = { apk: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20", aab: "bg-purple-500/10 text-purple-400 border-purple-500/20" };
export default function ArtifactBadge({ type, size }: Props) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${typeColor[type?.toLowerCase()] || "bg-gray-700 text-gray-400 border-gray-600"}`}>
      <Package className="w-3 h-3" />{type?.toUpperCase()}{size && ` • ${size}`}
    </span>
  );
}
