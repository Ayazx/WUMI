-- 1) Ensure app_role and user_roles infrastructure exists
do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type app_role as enum ('admin','provider','patient');
  end if;
end $$;

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  );
$$;

-- 2) Profiles: align columns used by the app
alter table public.profiles
  add column if not exists full_name text default '',
  add column if not exists role app_role default 'patient',
  add column if not exists demo_access boolean not null default false,
  add column if not exists created_at timestamptz default now(),
  add column if not exists updated_at timestamptz default now();

-- 3) Safe trigger to auto-create profiles on new auth.users
create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role, demo_access)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.email, ''),
    'patient',
    false
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.create_profile_for_new_user();

-- 4) RLS sanity
alter table public.profiles enable row level security;
do $$ begin
  create policy "read own profile" on public.profiles for select using (auth.uid() = id);
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "update own profile" on public.profiles for update using (auth.uid() = id);
exception when duplicate_object then null; end $$;

-- 5) demo_requests admin policies (ensure present)
alter table public.demo_requests enable row level security;
do $$ begin
  create policy "Admins can select demo requests"
  on public.demo_requests for select using (public.has_role(auth.uid(),'admin'));
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "Admins can update demo requests"
  on public.demo_requests for update using (public.has_role(auth.uid(),'admin'));
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "Anyone can insert demo requests"
  on public.demo_requests for insert with check (true);
exception when duplicate_object then null; end $$;