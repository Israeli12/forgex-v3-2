import { createClient } from "@/lib/supabase/server";
export async function getUserApiKeys(userId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("api_keys").select("id, name, created_at, last_used_at").eq("user_id", userId).order("created_at", { ascending: false });
  return data || [];
}
