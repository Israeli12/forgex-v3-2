import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: original } = await supabase.from("builds").select("*").eq("id", params.id).eq("user_id", user.id).single();
  if (!original) return NextResponse.json({ error: "Build not found" }, { status: 404 });

  const { data: profile } = await supabase.from("users").select("builds_used, builds_limit").eq("id", user.id).single();
  if (profile && profile.builds_used >= profile.builds_limit) {
    return NextResponse.json({ error: "Build limit reached. Upgrade your plan." }, { status: 403 });
  }

  const { data: newBuild, error } = await supabase.from("builds").insert({
    project_id: original.project_id, user_id: user.id, build_type: original.build_type,
    branch: original.branch, status: "queued", triggered_at: new Date().toISOString(),
  }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await supabase.from("users").update({ builds_used: (profile?.builds_used || 0) + 1 }).eq("id", user.id);
  return NextResponse.json({ build: newBuild }, { status: 201 });
}
