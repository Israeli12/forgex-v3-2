import { triggerBuild } from "@/lib/github/actions";
import { createClient } from "@/lib/supabase/server";

export async function triggerProjectBuild({ projectId, userId, buildType, branch }: { projectId: string; userId: string; buildType: string; branch?: string }) {
  const supabase = await createClient();
  const { data: project } = await supabase.from("projects").select("*").eq("id", projectId).single();
  if (!project) throw new Error("Project not found");
  
  const { data: userData } = await supabase.from("users").select("github_access_token, builds_used, builds_limit").eq("id", userId).single();
  
  if (project.source === "github" && !userData?.github_access_token) {
    throw new Error("GitHub not connected");
  }
  if (userData.builds_used >= userData.builds_limit) throw new Error("Build limit reached");
  
  const { data: build } = await supabase.from("builds").insert({ 
    project_id: projectId, 
    user_id: userId, 
    status: "pending", 
    build_type: buildType, 
    branch: branch || project.default_branch || "main", 
    platform: "android" 
  }).select().single();
  
  const centralToken = process.env.GITHUB_TOKEN;
  if (!centralToken) throw new Error("Central GITHUB_TOKEN not configured");

  await triggerBuild({ 
    token: centralToken, 
    repoUrl: project.repo_url, 
    zipUrl: project.zip_url,
    source: project.source,
    branch: branch || project.default_branch || "main", 
    framework: project.framework, 
    buildType, 
    buildId: build.id 
  });
  
  await supabase.from("builds").update({ status: "queued" }).eq("id", build.id);
  await supabase.from("users").update({ builds_used: userData.builds_used + 1 }).eq("id", userId);
  return build;
}
