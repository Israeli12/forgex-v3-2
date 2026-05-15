-- Billing tables
-- Stripe customer + subscription tracking

alter table public.users
  add column if not exists stripe_customer_id text,
  add column if not exists stripe_subscription_id text,
  add column if not exists plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  add column if not exists builds_used integer not null default 0,
  add column if not exists builds_limit integer not null default 10,
  add column if not exists storage_used bigint not null default 0,
  add column if not exists storage_limit bigint not null default 524288000, -- 500MB
  add column if not exists github_access_token text,
  add column if not exists github_username text,
  add column if not exists notification_prefs jsonb default '{}',
  add column if not exists full_name text;

-- Announcements
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  message text not null,
  type text not null default 'info' check (type in ('info','warning','success','error')),
  active boolean not null default true,
  created_at timestamp with time zone default now()
);

-- Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  type text not null,
  message text not null,
  read boolean not null default false,
  created_at timestamp with time zone default now()
);
alter table public.notifications enable row level security;
create policy "Users see own notifications" on public.notifications for all using (auth.uid() = user_id);

-- Feature flags
create table if not exists public.feature_flags (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  enabled boolean not null default false,
  description text,
  updated_at timestamp with time zone default now()
);

-- Teams
create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  owner_id uuid not null references public.users(id) on delete cascade,
  created_at timestamp with time zone default now()
);

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  joined_at timestamp with time zone default now(),
  unique(team_id, user_id)
);

alter table public.teams enable row level security;
alter table public.team_members enable row level security;
create policy "Team members can view team" on public.teams for select using (
  auth.uid() = owner_id or
  exists (select 1 from public.team_members where team_id = teams.id and user_id = auth.uid())
);

-- API keys
create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  key_hash text not null unique,
  last_used_at timestamp with time zone,
  created_at timestamp with time zone default now()
);
alter table public.api_keys enable row level security;
create policy "Users manage own keys" on public.api_keys for all using (auth.uid() = user_id);

-- Artifact shares
create table if not exists public.artifact_shares (
  id uuid primary key default gen_random_uuid(),
  artifact_id uuid not null references public.artifacts(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  token text not null unique,
  expires_at timestamp with time zone not null,
  created_at timestamp with time zone default now()
);
