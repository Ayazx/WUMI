-- Add role column to profiles table (allow null for existing rows)
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS role text DEFAULT 'patient';

-- Add full_name column as alias for display_name (keep both for backward compatibility)
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS full_name text;

-- Copy display_name to full_name for existing rows
UPDATE public.profiles 
SET full_name = display_name 
WHERE full_name IS NULL;

-- Add index on role for faster queries
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- Update RLS policy to allow admins to update demo_access
DROP POLICY IF EXISTS "Admins can update any profile" ON public.profiles;

CREATE POLICY "Admins can update any profile"
ON public.profiles
FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));