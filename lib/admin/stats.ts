import { createClient } from "@/lib/supabase/server";
export async function getAdminStats() {
  const supabase = await createClient();
  const [{ count: users }, { count: projects }, { count: builds }, { count: artifacts }] = await Promise.all([
    supabase.from("users").select("*", { count: "exact", head: true }),
    supabase.from("projects").select("*", { count: "exact", head: true }),
    supabase.from("builds").select("*", { count: "exact", head: true }),
    supabase.from("artifacts").select("*", { count: "exact", head: true }),
  ]);
  const today = new Date().toISOString().split("T")[0];
  const { count: buildsToday } = await supabase.from("builds").select("*", { count: "exact", head: true }).gte("triggered_at", today);
  return { total_users: users || 0, total_projects: projects || 0, total_builds: builds || 0, total_artifacts: artifacts || 0, builds_today: buildsToday || 0 };
}
