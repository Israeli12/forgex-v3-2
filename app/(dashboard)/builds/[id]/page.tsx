import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, CheckCircle, XCircle, Clock, Loader } from "lucide-react";
import { formatDate, formatDuration, formatBytes } from "@/lib/utils/format";
import BuildLogsViewer from "@/components/builds/BuildLogsViewer";
export default async function BuildDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: build } = await supabase.from("builds").select("*, projects(name, framework, repo_url)").eq("id", params.id).eq("user_id", user!.id).single();
  if (!build) notFound();
  const { data: artifacts } = await supabase.from("artifacts").select("*").eq("build_id", build.id);
  const statusIcon: any = { success: <CheckCircle className="w-5 h-5 text-green-400" />, failed: <XCircle className="w-5 h-5 text-red-400" />, building: <Loader className="w-5 h-5 text-yellow-400 animate-spin" />, queued: <Clock className="w-5 h-5 text-blue-400" />, pending: <Clock className="w-5 h-5 text-gray-400" /> };
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <Link href="/builds" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link>
        <div className="flex items-center gap-2">{statusIcon[build.status] || statusIcon.pending}<div><h1 className="text-xl font-bold text-white">{build.projects?.name} — {build.build_type?.toUpperCase()}</h1><p className="text-gray-400 text-sm">{formatDate(build.triggered_at)}</p></div></div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[{ label: "Status", value: build.status }, { label: "Type", value: build.build_type?.toUpperCase() }, { label: "Branch", value: build.branch }, { label: "Duration", value: build.duration_seconds ? formatDuration(build.duration_seconds) : "—" }].map(({ label, value }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4"><p className="text-xs text-gray-500 mb-1">{label}</p><p className="text-sm font-medium text-white capitalize">{value}</p></div>
        ))}
      </div>
      {artifacts && artifacts.length > 0 && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="font-semibold text-white mb-4">Artifacts</h2>
          <div className="space-y-2">
            {artifacts.map((artifact: any) => (
              <div key={artifact.id} className="flex items-center justify-between bg-gray-800 rounded-lg px-4 py-3">
                <div><p className="text-sm text-white font-medium">{artifact.file_name}</p><p className="text-xs text-gray-500">{formatBytes(artifact.file_size || 0)} • {artifact.type?.toUpperCase()}</p></div>
                <a href={artifact.download_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"><Download className="w-3 h-3" />Download</a>
              </div>
            ))}
          </div>
        </div>
      )}
      {build.error_message && (<div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4"><p className="text-sm font-medium text-red-400 mb-1">Build Failed</p><p className="text-sm text-red-300/70">{build.error_message}</p></div>)}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4"><h2 className="font-semibold text-white">Build Logs</h2><Link href={`/builds/${build.id}/logs`} className="text-xs text-indigo-400 hover:text-indigo-300">Full logs →</Link></div>
        <BuildLogsViewer buildId={build.id} />
      </div>
    </div>
  );
}
