import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ArtifactPreview from "@/components/artifacts/ArtifactPreview";
import DownloadButton from "@/components/artifacts/DownloadButton";

export default async function ArtifactDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: artifact } = await supabase.from("artifacts").select("*, projects(name), builds(build_type, branch, status)").eq("id", params.id).eq("user_id", user!.id).single();
  if (!artifact) notFound();
  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/artifacts" className="text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-5 h-5" /></Link>
        <div><h1 className="text-xl font-bold text-white">Artifact Details</h1><p className="text-gray-400 text-sm">{artifact.projects?.name}</p></div>
      </div>
      <ArtifactPreview artifact={artifact} />
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h2 className="font-semibold text-white mb-4">Build Info</h2>
        <div className="grid grid-cols-2 gap-3">
          {[{ label: "Type", value: artifact.builds?.build_type?.toUpperCase() }, { label: "Branch", value: artifact.builds?.branch }, { label: "Build Status", value: artifact.builds?.status }, { label: "Project", value: artifact.projects?.name }].map(({ label, value }) => (
            <div key={label} className="bg-gray-800 rounded-lg px-4 py-3"><p className="text-xs text-gray-500 mb-1">{label}</p><p className="text-sm text-white capitalize">{value || "—"}</p></div>
          ))}
        </div>
      </div>
      <DownloadButton url={artifact.download_url} fileName={artifact.file_name} />
    </div>
  );
}
