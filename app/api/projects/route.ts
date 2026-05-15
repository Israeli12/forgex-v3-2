import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const framework = searchParams.get("framework");
  const source = searchParams.get("source");

  let query = supabase.from("projects").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
  if (framework) query = query.eq("framework", framework);
  if (source) query = query.eq("source", source);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ projects: data });
}

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, description, framework, source, repo_url, default_branch = "main", zip_url } = body;
  if (!name || !framework || !source) return NextResponse.json({ error: "name, framework, source required" }, { status: 400 });

  const { data, error } = await supabase.from("projects").insert({
    user_id: user.id, name, description, framework, source, repo_url, default_branch, zip_url, is_public: false,
  }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ project: data }, { status: 201 });
}
