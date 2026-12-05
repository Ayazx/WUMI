-- A.1: Ensure app_role enum, user_roles table, and has_role function exist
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

alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  );
$$;

-- A.2: Profiles auto-create trigger
create or replace function public.create_profile_for_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, user_id, display_name, demo_access)
  values (new.id, new.id, coalesce(new.raw_user_meta_data->>'full_name',''), false)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.create_profile_for_new_user();

-- A.3: RLS policies (idempotent using DO blocks)
alter table public.profiles enable row level security;

do $$ begin
  create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
exception when duplicate_object then null; end $$;

-- demo_requests policies
alter table public.demo_requests enable row level security;

do $$ begin
  create policy "Anyone can insert demo requests" on public.demo_requests for insert with check (true);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Admins can select demo requests" on public.demo_requests for select using (public.has_role(auth.uid(),'admin'));
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Admins can update demo requests" on public.demo_requests for update using (public.has_role(auth.uid(),'admin'));
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Users can view their own demo requests" on public.demo_requests for select using (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

-- user_roles policies
do $$ begin
  create policy "Users can view own roles" on public.user_roles for select using (auth.uid() = user_id);
exception when duplicate_object then null; end $$;