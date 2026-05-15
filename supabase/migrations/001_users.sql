create extension if not exists "uuid-ossp";
create type user_role as enum ('user', 'admin');
create type plan_type as enum ('free', 'pro', 'team');
create table public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null unique,
  full_name text,
  avatar_url text,
  github_username text,
  github_access_token text,
  role user_role default 'user',
  plan plan_type default 'free',
  stripe_customer_id text,
  builds_used integer default 0,
  builds_limit integer default 10,
  storage_used bigint default 0,
  storage_limit bigint default 524288000,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.users enable row level security;
create policy "Users can view own profile" on public.users for select using (auth.uid() = id);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);
create or replace function public.handle_new_user() returns trigger as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
