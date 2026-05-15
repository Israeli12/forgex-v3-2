import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data, error } = await supabase.from("artifacts").select("*, projects(name), builds(build_type, branch)").eq("id", params.id).eq("user_id", user.id).single();
  if (error || !data) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ artifact: data });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: artifact } = await supabase.from("artifacts").select("file_key, file_size").eq("id", params.id).eq("user_id", user.id).single();
  if (!artifact) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { error } = await supabase.from("artifacts").delete().eq("id", params.id).eq("user_id", user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Decrement storage usage
  const { data: profile } = await supabase.from("users").select("storage_used").eq("id", user.id).single();
  const newStorage = Math.max((profile?.storage_used || 0) - (artifact.file_size || 0), 0);
  await supabase.from("users").update({ storage_used: newStorage }).eq("id", user.id);

  return NextResponse.json({ success: true });
}
