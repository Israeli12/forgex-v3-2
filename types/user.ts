export type UserRole = "user" | "admin";
export type PlanType = "free" | "pro" | "team";

export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  github_username?: string;
  github_access_token?: string;
  role: UserRole;
  plan: PlanType;
  stripe_customer_id?: string;
  builds_used: number;
  builds_limit: number;
  storage_used: number;
  storage_limit: number;
  created_at: string;
  updated_at: string;
}
