export type TeamRole = "owner" | "admin" | "member";

export interface Team {
  id: string;
  name: string;
  slug: string;
  owner_id: string;
  avatar_url?: string;
  created_at: string;
}

export interface TeamMember {
  id: string;
  team_id: string;
  user_id: string;
  role: TeamRole;
  joined_at: string;
  user?: { email: string; full_name?: string; avatar_url?: string };
}
