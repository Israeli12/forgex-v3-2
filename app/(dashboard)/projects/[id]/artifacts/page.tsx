import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";
import ArtifactCard from "@/components/artifacts/ArtifactCard";

export default async function ProjectArtifactsPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: project } = await supabase.from("projects").select("*").eq("id", params.id).eq("user_id", user!.id).single();
  if (!project) notFound();
  const { data: artifacts } = await supabase.from("artifacts").select("*, projects(name), builds(build_type, branch)").eq("user_id", user!.id).order("created_at", { ascending: false });
  const projectArtifacts = artifacts?.filter((a: any) => a.projects?.name === project.name) || [];
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href={`/projects/${params.id}`} className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link>
        <div><h1 className="text-2xl font-bold text-white">Artifacts</h1><p className="text-gray-400 text-sm mt-0.5">{project.name}</p></div>
      </div>
      {projectArtifacts.length > 0 ? (
        <div className="space-y-3">{projectArtifacts.map((a: any) => <ArtifactCard key={a.id} artifact={a} />)}</div>
      ) : (
        <div className="text-center py-20 bg-gray-900 border border-gray-800 rounded-xl">
          <Package className="w-12 h-12 text-gray-700 mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No artifacts yet</h3>
          <p className="text-gray-500 text-sm">Artifacts appear here after a successful build.</p>
        </div>
      )}
    </div>
  );
}
