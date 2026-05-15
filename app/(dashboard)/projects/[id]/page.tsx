import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Hammer, Settings, Package, ArrowLeft } from "lucide-react";
import { formatDate, formatRelative } from "@/lib/utils/format";
import TriggerBuildModal from "@/components/builds/TriggerBuildModal";
export default async function ProjectPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: project } = await supabase.from("projects").select("*").eq("id", params.id).eq("user_id", user!.id).single();
  if (!project) notFound();
  const { data: builds } = await supabase.from("builds").select("*").eq("project_id", project.id).order("triggered_at", { ascending: false }).limit(10);
  const successCount = builds?.filter((b) => b.status === "success").length || 0;
  const totalBuilds = builds?.length || 0;
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/projects" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="w-10 h-10 bg-indigo-600/20 rounded-lg flex items-center justify-center text-xl">{project.framework === "flutter" ? "🐦" : project.framework === "react_native" ? "⚛️" : project.framework === "cordova" ? "📱" : project.framework === "ionic" ? "⚡" : "🔋"}</div>
          <div><h1 className="text-2xl font-bold text-white">{project.name}</h1><p className="text-gray-400 text-sm capitalize">{project.framework?.replace("_", " ")} • {project.source}</p></div>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/projects/${project.id}/settings`} className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white text-sm px-3 py-2 rounded-lg transition-colors"><Settings className="w-4 h-4" />Settings</Link>
          <Link href={`/builds?project=${project.id}`} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"><Hammer className="w-4 h-4" />New Build</Link>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4"><p className="text-xs text-gray-500 mb-1">Total Builds</p><p className="text-2xl font-bold text-white">{totalBuilds}</p></div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4"><p className="text-xs text-gray-500 mb-1">Success Rate</p><p className="text-2xl font-bold text-green-400">{totalBuilds > 0 ? Math.round((successCount / totalBuilds) * 100) : 0}%</p></div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4"><p className="text-xs text-gray-500 mb-1">Created</p><p className="text-sm font-medium text-white mt-1">{formatDate(project.created_at)}</p></div>
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4"><h2 className="font-semibold text-white">Recent Builds</h2><Link href={`/projects/${project.id}/builds`} className="text-xs text-indigo-400 hover:text-indigo-300">View all →</Link></div>
        {builds && builds.length > 0 ? (
          <div className="space-y-2">
            {builds.map((build: any) => (
              <Link key={build.id} href={`/builds/${build.id}`} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors">
                <div className="flex items-center gap-3"><span className={`w-2 h-2 rounded-full ${build.status === "success" ? "bg-green-400" : build.status === "failed" ? "bg-red-400" : build.status === "building" ? "bg-yellow-400 animate-pulse" : "bg-gray-500"}`} /><div><p className="text-sm text-white capitalize">{build.build_type} • {build.branch}</p><p className="text-xs text-gray-500">{formatRelative(build.triggered_at)}</p></div></div>
                <span className={`text-xs px-2 py-1 rounded capitalize font-medium ${build.status === "success" ? "bg-green-500/10 text-green-400" : build.status === "failed" ? "bg-red-500/10 text-red-400" : build.status === "building" ? "bg-yellow-500/10 text-yellow-400" : "bg-gray-700 text-gray-400"}`}>{build.status}</span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-8"><Hammer className="w-8 h-8 text-gray-700 mx-auto mb-2" /><p className="text-gray-500 text-sm">No builds yet</p></div>
        )}
      </div>
    </div>
  );
}
