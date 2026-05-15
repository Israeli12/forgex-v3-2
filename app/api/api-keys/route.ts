import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import crypto from "crypto";
export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { name } = await request.json();
  if (!name) return NextResponse.json({ error: "Name required" }, { status: 400 });
  const key = `fgx_${crypto.randomBytes(32).toString("hex")}`;
  const hashedKey = crypto.createHash("sha256").update(key).digest("hex");
  await supabase.from("api_keys").insert({ user_id: user.id, name, hashed_key: hashedKey });
  return NextResponse.json({ key });
}
