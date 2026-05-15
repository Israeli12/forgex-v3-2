import Link from "next/link";
import { Github, Upload } from "lucide-react";
import { formatDate } from "@/lib/utils/format";
const frameworkIcon: Record<string, string> = { flutter: "🐦", react_native: "⚛️", cordova: "📱", ionic: "⚡", capacitor: "🔋" };
interface Project { id: string; name: string; description?: string; framework: string; source: string; created_at: string; }
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.id}`} className="group bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-xl p-5 transition-all block">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 bg-indigo-600/20 rounded-lg flex items-center justify-center text-xl">{frameworkIcon[project.framework] || "📦"}</div>
        <span className="flex items-center gap-1 text-xs text-gray-500">
          {project.source === "github" ? <><Github className="w-3 h-3" />GitHub</> : <><Upload className="w-3 h-3" />ZIP</>}
        </span>
      </div>
      <h3 className="font-semibold text-white group-hover:text-indigo-400 transition-colors">{project.name}</h3>
      {project.description && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{project.description}</p>}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-800">
        <span className="text-xs text-gray-500 capitalize">{project.framework?.replace("_", " ")}</span>
        <span className="text-xs text-gray-500">{formatDate(project.created_at)}</span>
      </div>
    </Link>
  );
}
