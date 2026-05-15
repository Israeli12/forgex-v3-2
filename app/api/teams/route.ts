import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data } = await supabase.from("teams").select("*, team_members(user_id, role)").or(`owner_id.eq.${user.id},team_members.user_id.eq.${user.id}`);
  return NextResponse.json({ teams: data || [] });
}

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, description } = await req.json();
  if (!name) return NextResponse.json({ error: "name required" }, { status: 400 });

  const { data: team, error } = await supabase.from("teams").insert({ name, description, owner_id: user.id }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await supabase.from("team_members").insert({ team_id: team.id, user_id: user.id, role: "owner" });
  return NextResponse.json({ team }, { status: 201 });
}
