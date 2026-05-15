export interface AdminStats {
  total_users: number;
  total_projects: number;
  total_builds: number;
  builds_today: number;
  storage_used_gb: number;
  revenue_mtd: number;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name?: string;
  plan: string;
  role: string;
  builds_used: number;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  resource_type: string;
  resource_id?: string;
  metadata?: Record<string, any>;
  created_at: string;
  user?: { email: string; full_name?: string };
}

export interface FeatureFlag {
  id: string;
  key: string;
  enabled: boolean;
  description?: string;
  updated_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  active: boolean;
  created_at: string;
}
