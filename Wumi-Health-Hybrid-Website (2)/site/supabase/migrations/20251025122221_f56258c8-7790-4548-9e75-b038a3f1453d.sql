-- Update the profile creation trigger to include role and full_name
CREATE OR REPLACE FUNCTION public.create_profile_for_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
begin
  insert into public.profiles (id, user_id, display_name, full_name, role, demo_access)
  values (
    new.id, 
    new.id, 
    coalesce(new.raw_user_meta_data->>'full_name', new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', new.email, ''),
    'patient',
    false
  )
  on conflict (id) do nothing;
  return new;
end;
$$;