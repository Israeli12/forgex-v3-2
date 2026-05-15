import { createClient } from "@/lib/supabase/server";
import AuditLogTable from "@/components/admin/AuditLogTable";

export default async function AuditLogsPage() {
  const supabase = await createClient();
  const { data: logs } = await supabase.from("audit_logs").select("*, users(email, full_name)").order("created_at", { ascending: false }).limit(200);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Audit Logs</h1><p className="text-gray-400 text-sm mt-1">All platform actions and events</p></div>
      <AuditLogTable logs={(logs || []).map((l: any) => ({ ...l, user: l.users }))} />
    </div>
  );
}
