import { createClient } from "@/lib/supabase/server";
export async function getAllUsers(page = 1, limit = 20) {
  const supabase = await createClient();
  const from = (page - 1) * limit;
  const { data, count } = await supabase.from("users").select("*", { count: "exact" }).order("created_at", { ascending: false }).range(from, from + limit - 1);
  return { users: data || [], count: count || 0 };
}
export async function updateUserPlan(userId: string, plan: string, buildsLimit: number, storageLimit: number) {
  const supabase = await createClient();
  await supabase.from("users").update({ plan, builds_limit: buildsLimit, storage_limit: storageLimit }).eq("id", userId);
}
