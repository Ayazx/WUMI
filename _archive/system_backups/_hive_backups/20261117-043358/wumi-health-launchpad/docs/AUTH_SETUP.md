# Authentication Setup Guide

## Overview
This document describes the authentication system for Wumi Health, including user auth, role-based access control, and demo access gating.

## Environment Variables

### Required in Lovable Project Settings
```
VITE_SUPABASE_URL=https://gqztkqgqqcboykoimwqv.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Supabase Edge Function Environment (auto-configured)
```
SUPABASE_URL=https://gqztkqgqqcboykoimwqv.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## Supabase Dashboard Settings

### Authentication → URL Configuration (CRITICAL)
- **Site URL**: Your live Lovable domain (e.g., `https://your-lovable-domain.app` or custom domain)
- **Additional Redirect URLs**: Add ALL environments:
  - `http://localhost:5173`
  - `https://localhost:5173`
  - Your staging preview domain(s)
  - Any custom domains

**Common Error**: "redirect not allowed" → Fix Site URL and Additional Redirect URLs

### Authentication → Email Provider
- **Confirm email**: OFF (for MVP speed - can enable later for production)
- Allows users to sign in immediately without email verification
- **Alternative**: If email confirmation must stay ON, use Dashboard → Authentication → Add user with "Auto confirm user" enabled

## Database Schema

### Tables
- **profiles**: User profile data including `demo_access` flag
- **user_roles**: Maps users to roles (admin, provider, patient)
- **demo_requests**: Stores demo access requests with approval workflow

### Functions
- **has_role(_user_id, _role)**: Security definer function to check if user has a specific role
- **create_profile_for_new_user()**: Trigger function that auto-creates profile on signup

### Enums
- **app_role**: Enum type with values ('admin', 'provider', 'patient')

## Edge Functions

### submit-demo-request
- **JWT Verification**: OFF (public endpoint)
- Handles demo request submissions from anonymous users
- Sends notifications to admin

### get-access-state
- **JWT Verification**: ON (authenticated users only)
- Checks if user has demo access
- Auto-grants access if their email has an approved request

### grant-demo-access
- **JWT Verification**: ON (authenticated users only)
- Admin-only function to approve demo requests
- Updates profile `demo_access` flag and sends approval email

## User Flows

### Sign Up Flow
1. User submits email/password on `/signup`
2. Supabase creates auth.users record
3. Trigger auto-creates profile in public.profiles table
4. User is immediately signed in (email confirmation disabled)

### Demo Access Flow
1. User submits request via `/request-demo`
2. Admin sees request in `/admin/access-requests`
3. Admin clicks "Approve" → calls `grant-demo-access` function
4. User's profile.demo_access is set to true
5. User can now access `/see-demo`

### Admin Bootstrap
To promote a user to admin (run in Supabase SQL Editor):
```sql
insert into public.user_roles (user_id, role)
select id, 'admin'::app_role
from auth.users
where email = 'wumihealth@gmail.com'
on conflict (user_id, role) do nothing;
```

**Important**: After promotion, the user must log out and back in to refresh their JWT token.

## Frontend Components

### AuthProvider (`src/hooks/useAuth.tsx`)
- Provides global auth context
- Exposes: `user`, `loading`, `signOut`, `refresh`
- Listens to auth state changes

### ProtectedRoute
- Redirects to `/signin` if user not authenticated
- Used for routes requiring any authenticated user

### AdminRoute
- Checks if user has 'admin' role via `has_role` RPC
- Redirects to `/` if not admin
- Used for `/admin/access-requests`

### Header
- Shows "Sign In" and "Request Demo" when logged out
- Shows user email, "Demo", "Admin" (if admin), and "Sign Out" when logged in
- Checks admin status via `has_role` RPC

## Security

### Row-Level Security (RLS)
All tables have RLS enabled with policies:
- **profiles**: Users can read/update own profile only
- **user_roles**: Users can view their own roles only
- **demo_requests**: 
  - Anyone can insert
  - Admins can select/update all
  - Users can view their own requests

### Admin Verification
Admin functions use `has_role(auth.uid(), 'admin')` security definer function to prevent recursive RLS issues.

### JWT Verification
Edge functions have appropriate JWT verification settings based on their access requirements.

## Testing Checklist

- [ ] Sign up creates profile automatically
- [ ] Admin bootstrap SQL executed for wumihealth@gmail.com
- [ ] Admin can access `/admin/access-requests` after login
- [ ] Admin can approve demo requests
- [ ] Approved users can access `/see-demo`
- [ ] Non-approved users see "Pending" state with Sign Out button
- [ ] Header shows correct auth state (logged in vs out)
- [ ] Admin link only visible to admin users

## Troubleshooting

### Sign Up Issues

#### "redirect not allowed" error
- Fix Site URL and Additional Redirect URLs in Supabase Dashboard
- Ensure your current domain is listed in Additional Redirect URLs

#### No verification email received
- Check if "Confirm email" is ON in Email Provider settings
- For MVP: Turn OFF "Confirm email" for immediate sign-in
- Alternative: Use Dashboard → Authentication → Add user with "Auto confirm user"

#### "Invalid credentials" on sign in
- Verify signup succeeded by checking Authentication → Users in Dashboard
- Check browser Network tab for actual error from `/auth/v1/signup` or `/auth/v1/token`
- Form validation may have prevented submission

### "Cannot access /admin/access-requests"
- Verify user has admin role in `user_roles` table
- Log out and back in to refresh JWT token
- Check Supabase edge function logs for errors

### "Demo access still pending after approval"
- Check edge function logs for `grant-demo-access`
- Verify profile.demo_access was updated in database
- User may need to refresh page or re-login

### Auth state not persisting
- Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set correctly
- Check browser localStorage for Supabase auth token
- Ensure `persistSession: true` in Supabase client config

### Debug Page
Visit `/auth-debug` to see current user session state and diagnose auth issues.
