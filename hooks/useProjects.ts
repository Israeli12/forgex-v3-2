"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
export function useProjects(userId: string) {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const fetchProjects = async () => {
    const { data } = await supabase.from("projects").select("*").eq("user_id", userId).order("created_at", { ascending: false });
    setProjects(data || []); setLoading(false);
  };
  useEffect(() => { if (!userId) return; fetchProjects(); }, [userId]);
  return { projects, loading, refetch: fetchProjects };
}
