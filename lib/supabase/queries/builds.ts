import { createClient } from "@/lib/supabase/server";
export async function getProjectBuilds(projectId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("builds").select("*").eq("project_id", projectId).order("triggered_at", { ascending: false });
  return data || [];
}
export async function getBuildById(buildId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("builds").select("*, projects(name, framework, repo_url)").eq("id", buildId).single();
  return data;
}
