import { createClient } from "@/lib/supabase/server";
export async function appendBuildLogs(buildId: string, newLogs: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("builds").select("logs").eq("id", buildId).single();
  const existing = data?.logs || "";
  await supabase.from("builds").update({ logs: existing + "\n" + newLogs }).eq("id", buildId);
}
