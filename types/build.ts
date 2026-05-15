export type BuildStatus = "pending" | "queued" | "building" | "success" | "failed" | "cancelled";
export type BuildPlatform = "android";
export type BuildType = "apk" | "aab";

export interface Build {
  id: string;
  project_id: string;
  user_id: string;
  status: BuildStatus;
  platform: BuildPlatform;
  build_type: BuildType;
  branch: string;
  commit_sha?: string;
  workflow_run_id?: number;
  apk_url?: string;
  aab_url?: string;
  logs?: string;
  error_message?: string;
  duration_seconds?: number;
  triggered_at: string;
  started_at?: string;
  finished_at?: string;
}

export interface BuildWithProject extends Build {
  projects?: { name: string; framework: string; repo_url?: string };
}
