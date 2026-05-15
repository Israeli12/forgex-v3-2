import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const repoUrl = searchParams.get("repo");
  if (!repoUrl) return NextResponse.json({ error: "repo param required" }, { status: 400 });

  const { data: profile } = await supabase.from("users").select("github_access_token").eq("id", user.id).single();
  const token = profile?.github_access_token || process.env.GITHUB_TOKEN;

  // Extract owner/repo from URL
  const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
  if (!match) return NextResponse.json({ error: "Invalid GitHub URL" }, { status: 400 });
  const [, owner, repo] = match;

  const res = await fetch(`https://api.github.com/repos/${owner}/${repo.replace(".git", "")}/branches`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
  });

  if (!res.ok) return NextResponse.json({ error: "Failed to fetch branches", branches: ["main", "master", "develop"] });
  const data = await res.json();
  return NextResponse.json({ branches: data.map((b: any) => b.name) });
}
