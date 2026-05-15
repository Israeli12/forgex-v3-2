create type project_source as enum ('github', 'zip');
create type framework_type as enum ('flutter', 'react_native', 'cordova', 'ionic', 'capacitor');
create table public.projects (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  name text not null,
  description text,
  framework framework_type not null,
  source project_source not null,
  repo_url text,
  repo_name text,
  default_branch text default 'main',
  zip_url text,
  is_public boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.projects enable row level security;
create policy "Users can crud own projects" on public.projects for all using (auth.uid() = user_id);
create index projects_user_id_idx on public.projects(user_id);
