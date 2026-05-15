import { createClient } from "@/lib/supabase/server";
export async function updateBuildStatus(buildId: string, status: string, extras?: Record<string, any>) {
  const supabase = await createClient();
  await supabase.from("builds").update({ status, ...extras, ...(status === "building" ? { started_at: new Date().toISOString() } : {}), ...(["success", "failed", "cancelled"].includes(status) ? { finished_at: new Date().toISOString() } : {}) }).eq("id", buildId);
}
