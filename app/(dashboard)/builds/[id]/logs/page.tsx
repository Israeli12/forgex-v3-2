import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default async function BuildLogsPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: build } = await supabase.from("builds").select("*, projects(name)").eq("id", params.id).eq("user_id", user!.id).single();
  if (!build) notFound();
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3"><Link href={`/builds/${params.id}`} className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><div><h1 className="text-xl font-bold text-white">Build Logs — {build.projects?.name}</h1><p className="text-gray-400 text-sm capitalize">{build.status}</p></div></div>
      <div className="bg-gray-950 border border-gray-800 rounded-xl p-5"><pre className="text-xs text-gray-300 font-mono whitespace-pre-wrap leading-relaxed">{build.logs || "Logs not available yet."}</pre></div>
    </div>
  );
}
