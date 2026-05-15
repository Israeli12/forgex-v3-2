import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus, FolderOpen, Github, Upload } from "lucide-react";
import { formatDate } from "@/lib/utils/format";
export default async function ProjectsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: projects } = await supabase.from("projects").select("*").eq("user_id", user!.id).order("created_at", { ascending: false });
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Projects</h1><p className="text-gray-400 text-sm mt-1">Manage your app projects</p></div>
        <Link href="/projects/new" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"><Plus className="w-4 h-4" />New Project</Link>
      </div>
      {projects && projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {projects.map((project: any) => (
            <Link key={project.id} href={`/projects/${project.id}`} className="bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-xl p-5 transition-all group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-indigo-600/20 rounded-lg flex items-center justify-center text-xl">{project.framework === "flutter" ? "🐦" : project.framework === "react_native" ? "⚛️" : project.framework === "cordova" ? "📱" : project.framework === "ionic" ? "⚡" : "🔋"}</div>
                <span className="flex items-center gap-1 text-xs text-gray-500">{project.source === "github" ? <><Github className="w-3 h-3" />GitHub</> : <><Upload className="w-3 h-3" />ZIP</>}</span>
              </div>
              <h3 className="font-semibold text-white group-hover:text-indigo-400 transition-colors">{project.name}</h3>
              {project.description && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{project.description}</p>}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-800">
                <span className="text-xs text-gray-500 capitalize">{project.framework?.replace("_", " ")}</span>
                <span className="text-xs text-gray-500">{formatDate(project.created_at)}</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-900 border border-gray-800 rounded-xl">
          <FolderOpen className="w-12 h-12 text-gray-700 mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No projects yet</h3>
          <p className="text-gray-500 text-sm mb-6">Create your first project to start building APKs</p>
          <Link href="/projects/new" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"><Plus className="w-4 h-4" />Create Project</Link>
        </div>
      )}
    </div>
  );
}
