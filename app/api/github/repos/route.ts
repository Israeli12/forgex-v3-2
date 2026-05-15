import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { getUserRepos } from "@/lib/github/repos";
export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { data: profile } = await supabase.from("users").select("github_access_token").eq("id", user.id).single();
    if (!profile?.github_access_token) return NextResponse.json({ error: "GitHub not connected" }, { status: 400 });
    const repos = await getUserRepos(profile.github_access_token);
    return NextResponse.json(repos);
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
