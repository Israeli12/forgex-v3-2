import { createClient } from "@/lib/supabase/client";
export function subscribeToBuildUpdates(buildId: string, onUpdate: (build: any) => void) {
  const supabase = createClient();
  const channel = supabase.channel(`build:${buildId}`).on("postgres_changes", { event: "UPDATE", schema: "public", table: "builds", filter: `id=eq.${buildId}` }, (payload) => { onUpdate(payload.new); }).subscribe();
  return () => { supabase.removeChannel(channel); };
}
export function subscribeToUserBuilds(userId: string, onUpdate: (build: any) => void) {
  const supabase = createClient();
  const channel = supabase.channel(`user-builds:${userId}`).on("postgres_changes", { event: "*", schema: "public", table: "builds", filter: `user_id=eq.${userId}` }, (payload) => { onUpdate(payload.new); }).subscribe();
  return () => { supabase.removeChannel(channel); };
}
