create table public.audit_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete set null,
  action text not null,
  resource_type text not null,
  resource_id text,
  metadata jsonb,
  ip_address text,
  created_at timestamptz default now()
);
create table public.announcements (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  message text not null,
  type text default 'info',
  active boolean default true,
  created_at timestamptz default now()
);
create table public.feature_flags (
  id uuid default uuid_generate_v4() primary key,
  key text not null unique,
  enabled boolean default false,
  description text,
  updated_at timestamptz default now()
);
