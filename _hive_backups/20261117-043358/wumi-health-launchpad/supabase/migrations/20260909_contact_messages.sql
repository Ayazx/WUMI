create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  organization text,
  persona text not null,
  message text not null,
  user_id uuid references auth.users(id) on delete set null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- No public reads/writes — inserts happen via the submit-contact edge fn
-- with the service role. Only admins (profiles.role = 'admin') may read.
create policy "admins read contact messages"
  on public.contact_messages
  for select
  using (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  ));
