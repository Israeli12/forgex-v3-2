import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

// Called by GitHub Actions after generating keystore — uploads the .jks as base64
export async function POST(req: Request) {
  const supabase = await createClient();
  const { project_id, user_id, keystore_b64 } = await req.json();
  if (!project_id || !keystore_b64) return NextResponse.json({ error: "project_id and keystore_b64 required" }, { status: 400 });

  const { error } = await supabase.from("keystores")
    .update({ keystore_b64, updated_at: new Date().toISOString() })
    .eq("project_id", project_id).eq("user_id", user_id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
