import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Github, Upload } from "lucide-react";
import { formatDate } from "@/lib/utils/format";

export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const { data: projects, count } = await supabase.from("projects").select("*, users(email)", { count: "exact" }).order("created_at", { ascending: false }).limit(100);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">All Projects</h1><p className="text-gray-400 text-sm mt-1">{count || 0} total projects</p></div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="grid grid-cols-5 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide">
          <span className="col-span-2">Project</span><span>Owner</span><span>Source</span><span>Created</span>
        </div>
        <div className="divide-y divide-gray-800">
          {projects?.map((p: any) => (
            <div key={p.id} className="grid grid-cols-5 px-4 py-3 items-center hover:bg-gray-800/30 transition-colors">
              <div className="col-span-2"><p className="text-sm font-medium text-white">{p.name}</p><p className="text-xs text-gray-500 capitalize">{p.framework?.replace("_", " ")}</p></div>
              <span className="text-xs text-gray-400">{p.users?.email}</span>
              <span className="flex items-center gap-1 text-xs text-gray-400">{p.source === "github" ? <><Github className="w-3 h-3" />GitHub</> : <><Upload className="w-3 h-3" />ZIP</>}</span>
              <span className="text-xs text-gray-500">{formatDate(p.created_at)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
