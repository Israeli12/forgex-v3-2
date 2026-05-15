export type ProjectSource = "github" | "zip";
export type FrameworkType = "flutter" | "react_native" | "cordova" | "ionic" | "capacitor";

export interface Project {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  framework: FrameworkType;
  source: ProjectSource;
  repo_url?: string;
  repo_name?: string;
  default_branch?: string;
  zip_url?: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}
