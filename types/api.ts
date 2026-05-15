export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiKey {
  id: string;
  user_id: string;
  name: string;
  hashed_key: string;
  last_used_at?: string;
  created_at: string;
}
