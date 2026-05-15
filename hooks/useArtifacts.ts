"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
export function useArtifacts(buildId: string) {
  const [artifacts, setArtifacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  useEffect(() => {
    if (!buildId) return;
    const fetch = async () => { const { data } = await supabase.from("artifacts").select("*").eq("build_id", buildId); setArtifacts(data || []); setLoading(false); };
    fetch();
    const channel = supabase.channel(`artifacts:${buildId}`).on("postgres_changes", { event: "INSERT", schema: "public", table: "artifacts", filter: `build_id=eq.${buildId}` }, (payload) => { setArtifacts((prev) => [payload.new, ...prev]); }).subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [buildId]);
  return { artifacts, loading };
}
