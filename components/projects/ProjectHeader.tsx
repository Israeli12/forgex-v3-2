import Link from "next/link";
import { ArrowLeft, Settings, Hammer } from "lucide-react";
const frameworkIcon: Record<string, string> = { flutter: "🐦", react_native: "⚛️", cordova: "📱", ionic: "⚡", capacitor: "🔋" };
interface Project { id: string; name: string; framework: string; source: string; }
export default function ProjectHeader({ project }: { project: Project }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Link href="/projects" className="text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-5 h-5" /></Link>
        <div className="w-10 h-10 bg-indigo-600/20 rounded-lg flex items-center justify-center text-xl">{frameworkIcon[project.framework] || "📦"}</div>
        <div>
          <h1 className="text-2xl font-bold text-white">{project.name}</h1>
          <p className="text-gray-400 text-sm capitalize">{project.framework?.replace("_", " ")} • {project.source}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Link href={`/projects/${project.id}/settings`} className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white text-sm px-3 py-2 rounded-lg transition-colors"><Settings className="w-4 h-4" />Settings</Link>
        <Link href={`/projects/${project.id}/builds`} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"><Hammer className="w-4 h-4" />New Build</Link>
      </div>
    </div>
  );
}
