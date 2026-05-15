import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { APP_URL } from "@/lib/utils/constants";

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: artifact } = await supabase.from("artifacts").select("id").eq("id", params.id).eq("user_id", user.id).single();
  if (!artifact) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const token = crypto.randomUUID().replace(/-/g, "");
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  const { error } = await supabase.from("artifact_shares").insert({ artifact_id: params.id, user_id: user.id, token, expires_at: expiresAt });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ url: `${APP_URL}/share/artifact/${token}`, expires_at: expiresAt });
}
