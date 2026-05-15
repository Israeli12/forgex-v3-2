import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

// Public API — requires API key in Authorization header
async function getUser(req: Request) {
  const supabase = await createClient();
  const authHeader = req.headers.get("authorization");
  const apiKey = authHeader?.replace("Bearer ", "").trim();

  if (!apiKey) return null;

  // Look up the API key
  const { data: keyRecord } = await supabase.from("api_keys").select("user_id, last_used_at").eq("key_hash", hashKey(apiKey)).single();
  if (!keyRecord) return null;

  // Touch last_used
  supabase.from("api_keys").update({ last_used_at: new Date().toISOString() }).eq("key_hash", hashKey(apiKey)).then(() => {});

  return keyRecord.user_id;
}

function hashKey(key: string) {
  // Simple hash — replace with crypto.createHash in production
  return Buffer.from(key).toString("base64");
}

export async function GET(req: Request) {
  const userId = await getUser(req);
  if (!userId) return NextResponse.json({ error: "Invalid API key" }, { status: 401 });

  const supabase = await createClient();
  const { searchParams } = new URL(req.url);
  const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 100);

  const { data } = await supabase.from("builds").select("id, status, build_type, branch, triggered_at, finished_at, duration_seconds").eq("user_id", userId).order("triggered_at", { ascending: false }).limit(limit);
  return NextResponse.json({ builds: data, count: data?.length });
}

export async function POST(req: Request) {
  const userId = await getUser(req);
  if (!userId) return NextResponse.json({ error: "Invalid API key" }, { status: 401 });

  const supabase = await createClient();
  const body = await req.json();
  const { project_id, build_type = "apk", branch = "main" } = body;
  if (!project_id) return NextResponse.json({ error: "project_id required" }, { status: 400 });

  const { data: profile } = await supabase.from("users").select("builds_used, builds_limit").eq("id", userId).single();
  if (profile && profile.builds_used >= profile.builds_limit) return NextResponse.json({ error: "Build limit reached" }, { status: 429 });

  const { data: build, error } = await supabase.from("builds").insert({ project_id, user_id: userId, build_type, branch, status: "queued", triggered_at: new Date().toISOString() }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await supabase.from("users").update({ builds_used: (profile?.builds_used || 0) + 1 }).eq("id", userId);
  return NextResponse.json({ build }, { status: 201 });
}
