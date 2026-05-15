-- Audit logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  action text not null,
  resource_type text not null,
  resource_id text,
  metadata jsonb default '{}',
  created_at timestamp with time zone default now()
);
alter table public.audit_logs enable row level security;
create policy "Admins see all audit logs" on public.audit_logs
  for select using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Artifact downloads tracking
create table if not exists public.artifact_downloads (
  id uuid primary key default gen_random_uuid(),
  artifact_id uuid not null references public.artifacts(id) on delete cascade,
  user_id uuid references public.users(id) on delete set null,
  downloaded_at timestamp with time zone default now()
);

-- Index on user_id for fast lookup
create index if not exists audit_logs_user_id_idx on public.audit_logs(user_id);
create index if not exists audit_logs_created_at_idx on public.audit_logs(created_at desc);
create index if not exists artifact_downloads_artifact_id_idx on public.artifact_downloads(artifact_id);

-- Add role column to users if not exists
alter table public.users add column if not exists role text not null default 'user' check (role in ('user','admin'));
