import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Hammer } from "lucide-react";
import { formatRelative, formatDuration } from "@/lib/utils/format";
import TriggerBuildModal from "@/components/builds/TriggerBuildModal";

export default async function ProjectBuildsPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: project } = await supabase.from("projects").select("*").eq("id", params.id).eq("user_id", user!.id).single();
  if (!project) notFound();
  const { data: builds } = await supabase.from("builds").select("*").eq("project_id", project.id).order("triggered_at", { ascending: false });
  const statusStyle: Record<string, string> = { success: "bg-green-500/10 text-green-400", failed: "bg-red-500/10 text-red-400", building: "bg-yellow-500/10 text-yellow-400", queued: "bg-blue-500/10 text-blue-400", pending: "bg-gray-700 text-gray-400" };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href={`/projects/${params.id}`} className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link>
          <div><h1 className="text-2xl font-bold text-white">All Builds</h1><p className="text-gray-400 text-sm">{project.name}</p></div>
        </div>
        <TriggerBuildModal projectId={project.id} projectName={project.name} source={project.source} defaultBranch={project.default_branch} />
      </div>
      {builds && builds.length > 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="grid grid-cols-5 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide"><span>Type</span><span>Branch</span><span>Duration</span><span>Triggered</span><span>Status</span></div>
          <div className="divide-y divide-gray-800">
            {builds.map((build: any) => (
              <Link key={build.id} href={`/builds/${build.id}`} className="grid grid-cols-5 px-4 py-3 hover:bg-gray-800/50 transition-colors items-center">
                <span className="text-sm font-medium text-white uppercase">{build.build_type}</span>
                <span className="text-sm text-gray-400">{build.branch}</span>
                <span className="text-sm text-gray-400">{build.duration_seconds ? formatDuration(build.duration_seconds) : "—"}</span>
                <span className="text-xs text-gray-500">{formatRelative(build.triggered_at)}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize w-fit ${statusStyle[build.status] || statusStyle.pending}`}>{build.status}</span>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-900 border border-gray-800 rounded-xl">
          <Hammer className="w-12 h-12 text-gray-700 mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No builds yet</h3>
          <p className="text-gray-500 text-sm mb-6">Trigger your first build to get started.</p>
          <TriggerBuildModal projectId={project.id} projectName={project.name} source={project.source} defaultBranch={project.default_branch} />
        </div>
      )}
    </div>
  );
}
