create type build_status as enum ('pending', 'queued', 'building', 'success', 'failed', 'cancelled');
create type build_platform as enum ('android');
create type build_type as enum ('apk', 'aab');
create table public.builds (
  id uuid default uuid_generate_v4() primary key,
  project_id uuid references public.projects(id) on delete cascade not null,
  user_id uuid references public.users(id) on delete cascade not null,
  status build_status default 'pending',
  platform build_platform default 'android',
  build_type build_type default 'apk',
  branch text default 'main',
  commit_sha text,
  workflow_run_id bigint,
  apk_url text,
  aab_url text,
  logs text,
  error_message text,
  duration_seconds integer,
  triggered_at timestamptz default now(),
  started_at timestamptz,
  finished_at timestamptz
);
alter table public.builds enable row level security;
create policy "Users can crud own builds" on public.builds for all using (auth.uid() = user_id);
create index builds_project_id_idx on public.builds(project_id);
create index builds_user_id_idx on public.builds(user_id);
create index builds_status_idx on public.builds(status);
