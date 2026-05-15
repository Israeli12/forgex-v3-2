import { createClient } from "@/lib/supabase/server";
import { Key } from "lucide-react";
import { formatDate } from "@/lib/utils/format";

export default async function AdminApiKeysPage() {
  const supabase = await createClient();
  const { data: keys, count } = await supabase.from("api_keys").select("*, users(email)", { count: "exact" }).order("created_at", { ascending: false }).limit(100);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">API Keys</h1><p className="text-gray-400 text-sm mt-1">{count || 0} active keys across all users</p></div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="grid grid-cols-4 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide"><span className="col-span-2">Key</span><span>Owner</span><span>Created</span></div>
        <div className="divide-y divide-gray-800">
          {keys?.map((k: any) => (
            <div key={k.id} className="grid grid-cols-4 px-4 py-3 items-center">
              <div className="col-span-2 flex items-center gap-2"><Key className="w-3.5 h-3.5 text-indigo-400" /><span className="text-sm text-white">{k.name}</span></div>
              <span className="text-xs text-gray-400">{k.users?.email}</span>
              <span className="text-xs text-gray-500">{formatDate(k.created_at)}</span>
            </div>
          ))}
          {!keys?.length && <div className="text-center py-10 text-gray-500 text-sm">No API keys yet.</div>}
        </div>
      </div>
    </div>
  );
}
