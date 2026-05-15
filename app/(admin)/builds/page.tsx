import { createClient } from "@/lib/supabase/server";
import BuildOversightTable from "@/components/admin/BuildOversightTable";
import { formatDate } from "@/lib/utils/format";

export default async function AdminBuildsPage() {
  const supabase = await createClient();
  const { data: builds } = await supabase.from("builds").select("*, users(email), projects(name)").order("triggered_at", { ascending: false }).limit(100);

  const total = builds?.length || 0;
  const active = builds?.filter((b: any) => ["queued","building","pending"].includes(b.status)).length || 0;
  const failed = builds?.filter((b: any) => b.status === "failed").length || 0;

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">All Builds</h1><p className="text-gray-400 text-sm mt-1">Platform-wide build oversight</p></div>
      <div className="grid grid-cols-3 gap-4">
        {[{ label: "Total", value: total, color: "text-white" }, { label: "Active", value: active, color: "text-yellow-400" }, { label: "Failed", value: failed, color: "text-red-400" }].map(({ label, value, color }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4"><p className="text-xs text-gray-500 mb-1">{label}</p><p className={`text-2xl font-bold ${color}`}>{value}</p></div>
        ))}
      </div>
      <BuildOversightTable builds={(builds || []).map((b: any) => ({ ...b, user: b.users, projects: b.projects }))} />
    </div>
  );
}
