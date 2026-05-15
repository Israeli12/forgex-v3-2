export type ArtifactType = "apk" | "aab";

export interface Artifact {
  id: string;
  build_id: string;
  project_id: string;
  user_id: string;
  type: ArtifactType;
  file_name: string;
  file_size?: number;
  storage_path: string;
  download_url?: string;
  share_token?: string;
  download_count: number;
  expires_at?: string;
  created_at: string;
}
