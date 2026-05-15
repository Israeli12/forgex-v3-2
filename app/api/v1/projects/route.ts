import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const authHeader = req.headers.get("authorization");
  const apiKey = authHeader?.replace("Bearer ", "").trim();
  if (!apiKey) return NextResponse.json({ error: "API key required" }, { status: 401 });

  const { data: keyRecord } = await supabase.from("api_keys").select("user_id").eq("key_hash", Buffer.from(apiKey).toString("base64")).single();
  if (!keyRecord) return NextResponse.json({ error: "Invalid API key" }, { status: 401 });

  const { data } = await supabase.from("projects").select("id, name, framework, source, created_at").eq("user_id", keyRecord.user_id).order("created_at", { ascending: false });
  return NextResponse.json({ projects: data, count: data?.length });
}
