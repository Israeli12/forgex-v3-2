import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const days = parseInt(searchParams.get("days") || "30");
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

  const [{ data: builds }, { data: artifacts }, { data: profile }] = await Promise.all([
    supabase.from("builds").select("status, build_type, triggered_at, duration_seconds").eq("user_id", user.id).gte("triggered_at", since),
    supabase.from("artifacts").select("file_size, created_at").eq("user_id", user.id),
    supabase.from("users").select("builds_used, builds_limit, storage_used, storage_limit, plan").eq("id", user.id).single(),
  ]);

  const total = builds?.length || 0;
  const success = builds?.filter((b) => b.status === "success").length || 0;
  const failed = builds?.filter((b) => b.status === "failed").length || 0;
  const durations = builds?.filter((b) => b.duration_seconds).map((b) => b.duration_seconds!) || [];
  const avgDuration = durations.length > 0 ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length) : 0;

  // Build daily counts
  const dailyCounts: Record<string, number> = {};
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    dailyCounts[d.toISOString().split("T")[0]] = 0;
  }
  builds?.forEach((b) => { const day = b.triggered_at?.split("T")[0]; if (day && dailyCounts[day] !== undefined) dailyCounts[day]++; });

  return NextResponse.json({
    summary: { total, success, failed, avgDuration, successRate: total > 0 ? Math.round((success / total) * 100) : 0 },
    daily: Object.entries(dailyCounts).map(([date, count]) => ({ date, count })),
    usage: { buildsUsed: profile?.builds_used, buildsLimit: profile?.builds_limit, storageUsed: profile?.storage_used, storageLimit: profile?.storage_limit, plan: profile?.plan },
    buildTypes: { apk: builds?.filter((b) => b.build_type === "apk").length || 0, aab: builds?.filter((b) => b.build_type === "aab").length || 0 },
  });
}
