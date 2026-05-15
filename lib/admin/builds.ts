import { createClient } from "@/lib/supabase/server";
export async function getAllBuilds(page = 1, limit = 20) {
  const supabase = await createClient();
  const from = (page - 1) * limit;
  const { data, count } = await supabase.from("builds").select("*, projects(name), users(email)", { count: "exact" }).order("triggered_at", { ascending: false }).range(from, from + limit - 1);
  return { builds: data || [], count: count || 0 };
}
