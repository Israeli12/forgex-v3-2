import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const authHeader = req.headers.get("authorization");
  const apiKey = authHeader?.replace("Bearer ", "").trim();
  if (!apiKey) return NextResponse.json({ error: "API key required" }, { status: 401 });

  const { data: keyRecord } = await supabase.from("api_keys").select("user_id").eq("key_hash", Buffer.from(apiKey).toString("base64")).single();
  if (!keyRecord) return NextResponse.json({ error: "Invalid API key" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const buildId = searchParams.get("build_id");
  let query = supabase.from("artifacts").select("id, file_name, file_size, type, download_url, created_at").eq("user_id", keyRecord.user_id);
  if (buildId) query = query.eq("build_id", buildId);

  const { data } = await query.order("created_at", { ascending: false }).limit(50);
  return NextResponse.json({ artifacts: data, count: data?.length });
}
