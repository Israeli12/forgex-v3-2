import { createClient } from "@/lib/supabase/server";
export async function getFeatureFlags() {
  const supabase = await createClient();
  const { data } = await supabase.from("feature_flags").select("*").order("key");
  return data || [];
}
export async function toggleFeatureFlag(id: string, enabled: boolean) {
  const supabase = await createClient();
  await supabase.from("feature_flags").update({ enabled, updated_at: new Date().toISOString() }).eq("id", id);
}
