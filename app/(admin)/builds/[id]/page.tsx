import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { formatDate, formatDuration } from "@/lib/utils/format";

export default async function AdminBuildDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: build } = await supabase.from("builds").select("*, users(email, full_name, plan), projects(name, framework)").eq("id", params.id).single();
  if (!build) notFound();

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-3"><Link href="/admin/builds" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><div><h1 className="text-xl font-bold text-white">Build — {build.projects?.name}</h1><p className="text-gray-400 text-sm">{build.users?.email}</p></div></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[{ label: "Status", value: build.status }, { label: "Type", value: build.build_type?.toUpperCase() }, { label: "Branch", value: build.branch }, { label: "Duration", value: build.duration_seconds ? formatDuration(build.duration_seconds) : "—" }].map(({ label, value }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4"><p className="text-xs text-gray-500 mb-1">{label}</p><p className="text-sm font-medium text-white capitalize">{value}</p></div>
        ))}
      </div>
      {build.logs && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5"><h2 className="font-semibold text-white mb-3">Logs</h2><pre className="text-xs text-gray-300 font-mono whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">{build.logs}</pre></div>
      )}
      {build.error_message && (<div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4"><p className="text-sm text-red-400">{build.error_message}</p></div>)}
    </div>
  );
}
