import { createGitHubClient } from "./client";

export async function triggerBuild({ 
  token, 
  repoUrl, 
  zipUrl,
  source,
  branch, 
  framework, 
  buildType, 
  buildId 
}: { 
  token: string; 
  repoUrl?: string; 
  zipUrl?: string;
  source: string;
  branch: string; 
  framework: string; 
  buildType: string; 
  buildId: string;
}) {
  // Use central builder repo if configured, otherwise fallback to the user's repo or a default
  const centralRepo = process.env.GITHUB_BUILDER_REPO || "forgex/builder";
  const [owner, repo] = centralRepo.split("/");
  
  const client = createGitHubClient(token);
  
  const workflowMap: Record<string, string> = { 
    flutter_apk: "flutter-apk.yml", 
    flutter_aab: "flutter-aab.yml", 
    react_native_apk: "react-apk.yml", 
    react_native_aab: "react-aab.yml", 
    cordova_apk: "cordova-apk.yml", 
    ionic_apk: "ionic-apk.yml" 
  };
  
  const workflowId = workflowMap[`${framework}_${buildType}`];
  if (!workflowId) throw new Error(`No workflow for ${framework} ${buildType}`);
  
  const inputs: Record<string, string> = { 
    build_id: buildId,
    source: source,
  };
  
  if (source === "github" && repoUrl) {
    inputs.repo_url = repoUrl;
    inputs.branch = branch;
  } else if (source === "zip" && zipUrl) {
    inputs.zip_url = zipUrl;
  } else {
    throw new Error("Invalid source or missing source URL");
  }

  const success = await client.triggerWorkflow(
    owner, 
    repo, 
    workflowId, 
    "main", // branch of the builder repo
    inputs
  );
  
  if (!success) throw new Error("Failed to trigger GitHub Actions workflow");
  
  return { owner, repo, workflowId };
}
