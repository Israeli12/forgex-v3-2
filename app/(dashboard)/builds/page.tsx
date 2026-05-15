import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Hammer } from "lucide-react";
import { formatRelative, formatDuration } from "@/lib/utils/format";
export default async function BuildsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: builds } = await supabase.from("builds").select("*, projects(name, framework)").eq("user_id", user!.id).order("triggered_at", { ascending: false });
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Builds</h1><p className="text-gray-400 text-sm mt-1">All your app builds in one place</p></div>
      {builds && builds.length > 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="grid grid-cols-5 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide"><span className="col-span-2">Project</span><span>Type</span><span>Duration</span><span>Status</span></div>
          <div className="divide-y divide-gray-800">
            {builds.map((build: any) => (
              <Link key={build.id} href={`/builds/${build.id}`} className="grid grid-cols-5 px-4 py-3 hover:bg-gray-800/50 transition-colors items-center">
                <div className="col-span-2"><p className="text-sm text-white font-medium">{build.projects?.name}</p><p className="text-xs text-gray-500">{formatRelative(build.triggered_at)}</p></div>
                <span className="text-sm text-gray-300 uppercase">{build.build_type}</span>
                <span className="text-sm text-gray-400">{build.duration_seconds ? formatDuration(build.duration_seconds) : "—"}</span>
                <span className={`text-xs px-2 py-1 rounded capitalize font-medium w-fit ${build.status === "success" ? "bg-green-500/10 text-green-400" : build.status === "failed" ? "bg-red-500/10 text-red-400" : build.status === "building" ? "bg-yellow-500/10 text-yellow-400" : build.status === "queued" ? "bg-blue-500/10 text-blue-400" : "bg-gray-700 text-gray-400"}`}>{build.status}</span>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-900 border border-gray-800 rounded-xl"><Hammer className="w-12 h-12 text-gray-700 mx-auto mb-4" /><h3 className="text-white font-semibold mb-2">No builds yet</h3><p className="text-gray-500 text-sm mb-6">Go to a project and trigger your first build</p><Link href="/projects" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">View Projects</Link></div>
      )}
    </div>
  );
}
