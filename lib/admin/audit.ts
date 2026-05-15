import { createClient } from "@/lib/supabase/server";
export async function getAuditLogs(page = 1, limit = 50) {
  const supabase = await createClient();
  const from = (page - 1) * limit;
  const { data, count } = await supabase.from("audit_logs").select("*, users(email, full_name)", { count: "exact" }).order("created_at", { ascending: false }).range(from, from + limit - 1);
  return { logs: data || [], count: count || 0 };
}
export async function createAuditLog(userId: string, action: string, resourceType: string, resourceId?: string, metadata?: Record<string, any>) {
  const supabase = await createClient();
  await supabase.from("audit_logs").insert({ user_id: userId, action, resource_type: resourceType, resource_id: resourceId, metadata });
}
