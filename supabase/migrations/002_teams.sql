create type team_role as enum ('owner', 'admin', 'member');
create table public.teams (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text not null unique,
  owner_id uuid references public.users(id) on delete cascade,
  avatar_url text,
  created_at timestamptz default now()
);
create table public.team_members (
  id uuid default uuid_generate_v4() primary key,
  team_id uuid references public.teams(id) on delete cascade,
  user_id uuid references public.users(id) on delete cascade,
  role team_role default 'member',
  joined_at timestamptz default now(),
  unique(team_id, user_id)
);
alter table public.teams enable row level security;
alter table public.team_members enable row level security;
