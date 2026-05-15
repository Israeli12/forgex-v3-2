import { createClient } from "@/lib/supabase/server";
export async function getRevenueSummary() {
  const supabase = await createClient();
  const { data } = await supabase.from("users").select("plan").neq("plan", "free");
  const proPlanCount = data?.filter((u) => u.plan === "pro").length || 0;
  const teamPlanCount = data?.filter((u) => u.plan === "team").length || 0;
  return { mrr: proPlanCount * 12 + teamPlanCount * 39, pro_count: proPlanCount, team_count: teamPlanCount };
}
