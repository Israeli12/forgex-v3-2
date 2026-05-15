import { createClient } from "@/lib/supabase/server";
export async function getUserProjects(userId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("projects").select("*").eq("user_id", userId).order("created_at", { ascending: false });
  return data || [];
}
export async function getProjectById(projectId: string, userId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("projects").select("*").eq("id", projectId).eq("user_id", userId).single();
  return data;
}
