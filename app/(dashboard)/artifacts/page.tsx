import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Package, Download } from "lucide-react";
import { formatBytes, formatRelative } from "@/lib/utils/format";
export default async function ArtifactsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: artifacts } = await supabase.from("artifacts").select("*, projects(name), builds(build_type, branch)").eq("user_id", user!.id).order("created_at", { ascending: false });
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Artifacts</h1><p className="text-gray-400 text-sm mt-1">All your built APKs and AABs</p></div>
      {artifacts && artifacts.length > 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="grid grid-cols-5 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide"><span className="col-span-2">File</span><span>Project</span><span>Size</span><span>Action</span></div>
          <div className="divide-y divide-gray-800">
            {artifacts.map((artifact: any) => (
              <div key={artifact.id} className="grid grid-cols-5 px-4 py-3 items-center hover:bg-gray-800/50 transition-colors">
                <div className="col-span-2 flex items-center gap-3"><div className="w-8 h-8 bg-indigo-600/20 rounded-lg flex items-center justify-center"><Package className="w-4 h-4 text-indigo-400" /></div><div><p className="text-sm text-white font-medium">{artifact.file_name}</p><p className="text-xs text-gray-500">{formatRelative(artifact.created_at)}</p></div></div>
                <span className="text-sm text-gray-300">{artifact.projects?.name}</span>
                <span className="text-sm text-gray-400">{formatBytes(artifact.file_size || 0)}</span>
                <a href={artifact.download_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors w-fit"><Download className="w-3 h-3" />Download</a>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-900 border border-gray-800 rounded-xl"><Package className="w-12 h-12 text-gray-700 mx-auto mb-4" /><h3 className="text-white font-semibold mb-2">No artifacts yet</h3><p className="text-gray-500 text-sm mb-6">Artifacts appear here after a successful build</p><Link href="/projects" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">Go to Projects</Link></div>
      )}
    </div>
  );
}
