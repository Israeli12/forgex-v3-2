"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
export function useSubscription(userId: string) {
  const [plan, setPlan] = useState<string>("free");
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  useEffect(() => {
    if (!userId) return;
    supabase.from("users").select("plan").eq("id", userId).single().then(({ data }) => { if (data) setPlan(data.plan); setLoading(false); });
  }, [userId]);
  return { plan, loading, isPro: plan === "pro" || plan === "team", isTeam: plan === "team" };
}
