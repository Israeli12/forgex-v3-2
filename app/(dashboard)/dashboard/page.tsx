import { createClient } from "@/lib/supabase/server";
import { Hammer, FolderOpen, Package, Zap } from "lucide-react";
import Link from "next/link";
import { formatDate, formatRelative } from "@/lib/utils/format";
export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: projects }, { data: builds }, { count: totalBuilds }, { count: totalProjects }] = await Promise.all([
    supabase.from("projects").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(5),
    supabase.from("builds").select("*, projects(name)").eq("user_id", user!.id).order("triggered_at", { ascending: false }).limit(5),
    supabase.from("builds").select("*", { count: "exact", head: true }).eq("user_id", user!.id),
    supabase.from("projects").select("*", { count: "exact", head: true }).eq("user_id", user!.id),
  ]);
  const stats = [
    { label: "Total Projects", value: totalProjects || 0, icon: <FolderOpen className="w-4 h-4 text-blue-400" /> },
    { label: "Total Builds", value: totalBuilds || 0, icon: <Hammer className="w-4 h-4 text-indigo-400" /> },
    { label: "Artifacts", value: 0, icon: <Package className="w-4 h-4 text-purple-400" /> },
    { label: "Builds Left", value: 10 - (totalBuilds || 0), icon: <Zap className="w-4 h-4 text-green-400" /> },
  ];
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Welcome back, {user?.user_metadata?.full_name?.split(" ")[0] || "Builder"} 👋</h1><p className="text-gray-400 text-sm mt-1">Here's what's happening with your apps</p></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-500">{label}</span>{icon}</div>
            <p className="text-2xl font-bold text-white">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4"><h2 className="font-semibold text-white">Recent Projects</h2><Link href="/projects" className="text-xs text-indigo-400 hover:text-indigo-300">View all →</Link></div>
          {projects && projects.length > 0 ? (
            <div className="space-y-3">{projects.map((p: any) => (<Link key={p.id} href={`/projects/${p.id}`} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors"><div><p className="text-sm font-medium text-white">{p.name}</p><p className="text-xs text-gray-500 capitalize">{p.framework?.replace("_", " ")}</p></div><span className="text-xs text-gray-500 capitalize bg-gray-700 px-2 py-1 rounded">{p.source}</span></Link>))}</div>
          ) : (<div className="text-center py-8"><p className="text-gray-500 text-sm">No projects yet</p><Link href="/projects/new" className="mt-2 inline-block text-indigo-400 text-sm hover:text-indigo-300">Create your first project →</Link></div>)}
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4"><h2 className="font-semibold text-white">Recent Builds</h2><Link href="/builds" className="text-xs text-indigo-400 hover:text-indigo-300">View all →</Link></div>
          {builds && builds.length > 0 ? (
            <div className="space-y-3">{builds.map((b: any) => (<Link key={b.id} href={`/builds/${b.id}`} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors"><div><p className="text-sm font-medium text-white">{b.projects?.name}</p><p className="text-xs text-gray-500 capitalize">{b.build_type} • {formatRelative(b.triggered_at)}</p></div><span className={`text-xs px-2 py-1 rounded capitalize font-medium ${b.status === "success" ? "bg-green-500/10 text-green-400" : b.status === "failed" ? "bg-red-500/10 text-red-400" : b.status === "building" ? "bg-yellow-500/10 text-yellow-400" : "bg-gray-700 text-gray-400"}`}>{b.status}</span></Link>))}</div>
          ) : (<div className="text-center py-8"><p className="text-gray-500 text-sm">No builds yet</p></div>)}
        </div>
      </div>
    </div>
  );
}
