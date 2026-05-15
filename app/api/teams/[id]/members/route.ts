import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { email, role = "member" } = await req.json();
  if (!email) return NextResponse.json({ error: "email required" }, { status: 400 });

  // Check requester is owner/admin
  const { data: membership } = await supabase.from("team_members").select("role").eq("team_id", params.id).eq("user_id", user.id).single();
  if (!membership || !["owner", "admin"].includes(membership.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  // Look up invitee
  const { data: invitee } = await supabase.from("users").select("id").eq("email", email).single();
  if (!invitee) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const { error } = await supabase.from("team_members").insert({ team_id: params.id, user_id: invitee.id, role });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { userId } = await req.json();
  const { error } = await supabase.from("team_members").delete().eq("team_id", params.id).eq("user_id", userId);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
