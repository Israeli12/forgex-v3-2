import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: artifact } = await supabase.from("artifacts").select("download_url, file_name").eq("id", params.id).eq("user_id", user.id).single();
  if (!artifact) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Log download event
  await supabase.from("artifact_downloads").insert({ artifact_id: params.id, user_id: user.id, downloaded_at: new Date().toISOString() }).maybeSingle();

  return NextResponse.redirect(artifact.download_url);
}
