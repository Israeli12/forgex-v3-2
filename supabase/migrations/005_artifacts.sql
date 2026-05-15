create type artifact_type as enum ('apk', 'aab');
create table public.artifacts (
  id uuid default uuid_generate_v4() primary key,
  build_id uuid references public.builds(id) on delete cascade not null,
  project_id uuid references public.projects(id) on delete cascade not null,
  user_id uuid references public.users(id) on delete cascade not null,
  type artifact_type not null,
  file_name text not null,
  file_size bigint,
  storage_path text not null,
  download_url text,
  share_token text unique default encode(gen_random_bytes(16), 'hex'),
  download_count integer default 0,
  expires_at timestamptz,
  created_at timestamptz default now()
);
alter table public.artifacts enable row level security;
create policy "Users can view own artifacts" on public.artifacts for all using (auth.uid() = user_id);
create index artifacts_build_id_idx on public.artifacts(build_id);
