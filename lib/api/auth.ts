import { createClient } from "@/lib/supabase/server";
import crypto from "crypto";
export async function getAuthUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}
export async function validateApiKey(key: string) {
  const supabase = await createClient();
  const hashed = crypto.createHash("sha256").update(key).digest("hex");
  const { data } = await supabase.from("api_keys").select("*, users(*)").eq("hashed_key", hashed).single();
  return data;
}
