import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import UserDetailCard from "@/components/admin/UserDetailCard";
import { formatDate } from "@/lib/utils/format";

export default async function AdminUserDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: user } = await supabase.from("users").select("*").eq("id", params.id).single();
  if (!user) notFound();

  const { data: builds } = await supabase.from("builds").select("status, build_type, triggered_at").eq("user_id", params.id).order("triggered_at", { ascending: false }).limit(10);
  const { data: projects } = await supabase.from("projects").select("id, name, framework").eq("user_id", params.id).limit(5);

  const statusColors: Record<string, string> = { success: "text-green-400", failed: "text-red-400", building: "text-yellow-400", queued: "text-blue-400", pending: "text-gray-400" };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3"><Link href="/admin/users" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><h1 className="text-xl font-bold text-white">User Detail</h1></div>
      <UserDetailCard user={user} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="font-semibold text-white mb-4">Recent Builds</h2>
          {builds && builds.length > 0 ? (
            <div className="space-y-2">{builds.map((b: any, i: number) => (<div key={i} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0"><span className="text-sm text-gray-300 uppercase">{b.build_type} • {formatDate(b.triggered_at)}</span><span className={`text-xs ${statusColors[b.status]}`}>{b.status}</span></div>))}</div>
          ) : <p className="text-gray-500 text-sm">No builds yet.</p>}
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="font-semibold text-white mb-4">Projects</h2>
          {projects && projects.length > 0 ? (
            <div className="space-y-2">{projects.map((p: any) => (<div key={p.id} className="flex items-center gap-2 py-2 border-b border-gray-800 last:border-0"><span className="text-sm text-white">{p.name}</span><span className="text-xs text-gray-500 capitalize ml-auto">{p.framework?.replace("_", " ")}</span></div>))}</div>
          ) : <p className="text-gray-500 text-sm">No projects yet.</p>}
        </div>
      </div>
    </div>
  );
}
