import { createClient } from "@/lib/supabase/server";
export async function getBuildArtifacts(buildId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("artifacts").select("*").eq("build_id", buildId);
  return data || [];
}
export async function getArtifactByShareToken(token: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("artifacts").select("*").eq("share_token", token).single();
  return data;
}
