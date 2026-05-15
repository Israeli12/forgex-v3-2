create table public.api_keys (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade,
  name text not null,
  hashed_key text not null unique,
  last_used_at timestamptz,
  created_at timestamptz default now()
);
alter table public.api_keys enable row level security;
create policy "Users manage own keys" on public.api_keys for all using (auth.uid() = user_id);
