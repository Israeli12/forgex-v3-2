"use client";
import { useEffect, useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
export function useBuildLogs(buildId: string) {
  const [logs, setLogs] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const supabase = createClient();
  const fetchLogs = async () => {
    const { data } = await supabase.from("builds").select("logs, status").eq("id", buildId).single();
    if (data) { setLogs(data.logs || "Waiting for logs..."); setLoading(false); if (["success", "failed", "cancelled"].includes(data.status)) { if (intervalRef.current) clearInterval(intervalRef.current); } }
  };
  useEffect(() => {
    if (!buildId) return;
    fetchLogs();
    intervalRef.current = setInterval(fetchLogs, 3000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [buildId]);
  return { logs, loading };
}
