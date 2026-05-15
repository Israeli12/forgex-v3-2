"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { subscribeToUserBuilds } from "@/lib/realtime/build-updates";
export function useBuilds(userId: string) {
  const [builds, setBuilds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const fetchBuilds = async () => {
    const { data } = await supabase.from("builds").select("*, projects(name, framework)").eq("user_id", userId).order("triggered_at", { ascending: false });
    setBuilds(data || []); setLoading(false);
  };
  useEffect(() => {
    if (!userId) return;
    fetchBuilds();
    const unsubscribe = subscribeToUserBuilds(userId, () => { fetchBuilds(); });
    return unsubscribe;
  }, [userId]);
  return { builds, loading, refetch: fetchBuilds };
}
