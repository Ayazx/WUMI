-- Create app_role enum if not exists
do $$ begin
  create type public.app_role as enum ('admin', 'moderator', 'user');
exception
  when duplicate_object then null;
end $$;

-- Create profiles table
create table if not exists public.profiles (
  id uuid not null references auth.users(id) on delete cascade primary key,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  bio text,
  demo_access boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Create user_roles table if not exists
create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);

alter table public.user_roles enable row level security;

-- Create security definer function to check roles
create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id
      and role = _role
  )
$$;

-- Create function to handle new user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, user_id, display_name)
  values (new.id, new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

-- Create trigger for new user signup
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Extend demo_requests with workflow fields
alter table public.demo_requests
  add column if not exists user_id uuid references auth.users(id) on delete set null,
  add column if not exists status text check (status in ('pending','approved','rejected')) default 'pending',
  add column if not exists approved_by uuid references auth.users(id),
  add column if not exists approved_at timestamptz,
  add column if not exists source text default 'website',
  add column if not exists notes_admin text;

-- Create indexes
create index if not exists idx_demo_requests_status on public.demo_requests(status);
create index if not exists idx_demo_requests_user_id on public.demo_requests(user_id);
create index if not exists idx_profiles_user_id on public.profiles(user_id);

-- RLS policies for profiles
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = user_id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = user_id);

drop policy if exists "Admins can update any profile" on public.profiles;
create policy "Admins can update any profile"
  on public.profiles for update
  using (public.has_role(auth.uid(), 'admin'));

-- RLS policies for user_roles
drop policy if exists "Users can view own roles" on public.user_roles;
create policy "Users can view own roles"
  on public.user_roles for select
  using (auth.uid() = user_id);

-- RLS policies for demo_requests
drop policy if exists "Admins can select demo requests" on public.demo_requests;
create policy "Admins can select demo requests"
  on public.demo_requests for select
  using (public.has_role(auth.uid(), 'admin'));

drop policy if exists "Admins can update demo requests" on public.demo_requests;
create policy "Admins can update demo requests"
  on public.demo_requests for update
  using (public.has_role(auth.uid(), 'admin'));

drop policy if exists "Users can view their own demo requests" on public.demo_requests;
create policy "Users can view their own demo requests"
  on public.demo_requests for select
  using (auth.uid() = user_id);