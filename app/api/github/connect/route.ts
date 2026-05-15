import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { token } = await req.json();
  if (!token) return NextResponse.json({ error: "token required" }, { status: 400 });

  const ghRes = await fetch("https://api.github.com/user", { headers: { Authorization: `Bearer ${token}` } });
  if (!ghRes.ok) return NextResponse.json({ error: "Invalid GitHub token" }, { status: 400 });
  const ghUser = await ghRes.json();

  const { error } = await supabase.from("users").update({ github_access_token: token, github_username: ghUser.login }).eq("id", user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ github_username: ghUser.login, connected: true });
}
