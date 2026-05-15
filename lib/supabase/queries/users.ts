import { createClient } from "@/lib/supabase/server";
export async function getUserProfile(userId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("users").select("*").eq("id", userId).single();
  return data;
}
export async function updateUserProfile(userId: string, updates: Record<string, any>) {
  const supabase = await createClient();
  const { data } = await supabase.from("users").update(updates).eq("id", userId).select().single();
  return data;
}
