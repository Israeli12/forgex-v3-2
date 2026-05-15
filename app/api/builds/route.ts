import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("project_id");
  const status = searchParams.get("status");
  const limit = parseInt(searchParams.get("limit") || "50");

  let query = supabase.from("builds").select("*, projects(name, framework)").eq("user_id", user.id).order("triggered_at", { ascending: false }).limit(limit);
  if (projectId) query = query.eq("project_id", projectId);
  if (status) query = query.eq("status", status);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ builds: data });
}

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { project_id, build_type = "apk", branch = "main" } = body;
  if (!project_id) return NextResponse.json({ error: "project_id required" }, { status: 400 });

  const { data: profile } = await supabase.from("users").select("builds_used, builds_limit, plan").eq("id", user.id).single();
  if (profile && profile.builds_used >= profile.builds_limit) {
    return NextResponse.json({ error: "Build limit reached. Upgrade your plan." }, { status: 403 });
  }

  const { data: project } = await supabase.from("projects").select("*").eq("id", project_id).eq("user_id", user.id).single();
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });

  const { data: build, error } = await supabase.from("builds").insert({
    project_id, user_id: user.id, build_type, branch, status: "queued", triggered_at: new Date().toISOString(),
  }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await supabase.from("users").update({ builds_used: (profile?.builds_used || 0) + 1 }).eq("id", user.id);

  // Dispatch to build engine
  fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/builds/${build.id}/dispatch`, { method: "POST" }).catch(() => {});

  return NextResponse.json({ build }, { status: 201 });
}
