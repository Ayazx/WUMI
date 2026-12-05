# Demo Access Control System

## Overview
The Demo Access Control system manages demo requests, admin approvals, and gates access to the AI HMIS demo at `/see-demo`.

## Architecture

### Database Tables
- **profiles**: User profiles with `demo_access` boolean flag
- **user_roles**: User roles (admin, moderator, user) stored separately for security
- **demo_requests**: Demo request submissions with workflow tracking

### Edge Functions
1. **submit-demo-request** (Public)
   - Captures demo request from form
   - Sends email notifications (user receipt + admin alert)
   - Path: `/functions/v1/submit-demo-request`

2. **grant-demo-access** (Admin only)
   - Approves demo requests
   - Sets `profiles.demo_access = true`
   - Sends approval email with demo link
   - Path: `/functions/v1/grant-demo-access`

3. **get-access-state** (Authenticated)
   - Returns user's demo access status
   - Path: `/functions/v1/get-access-state`

### Frontend Routes
- `/request-demo` - Public demo request form
- `/see-demo` - Gated AI demo (requires approval)
- `/admin/access-requests` - Admin panel to approve/reject requests

## Setup

### 1. Environment Variables (Supabase Secrets)
```bash
# Required
SUPABASE_URL=your-project-url
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_PUBLISHABLE_KEY=your-anon-key

# Email (Resend)
RESEND_API_KEY=your-resend-api-key
FROM_EMAIL=demo@wumihealth.com
ADMIN_NOTIFY_EMAILS=admin@wumihealth.com,team@wumihealth.com
```

### 2. Create Admin User
To create an admin user, run this SQL in Supabase:

```sql
-- First, sign up a user via your app or Supabase dashboard
-- Then insert their role:
insert into public.user_roles (user_id, role)
values ('your-user-id-here', 'admin');
```

### 3. Email Setup (Optional)
If you don't have a Resend API key yet:
1. Sign up at [resend.com](https://resend.com)
2. Verify your domain at [resend.com/domains](https://resend.com/domains)
3. Create an API key at [resend.com/api-keys](https://resend.com/api-keys)
4. Add `RESEND_API_KEY` to Supabase secrets

**Without Resend**: Edge functions will log emails to console instead of sending them.

## User Flows

### Anonymous User Requests Demo
1. User fills out form at `/request-demo`
2. Request stored in `demo_requests` with `status='pending'`
3. User receives email receipt (if Resend configured)
4. Admin receives notification email

### Admin Approves Request
1. Admin visits `/admin/access-requests`
2. Clicks "Approve" on pending request
3. System calls `grant-demo-access` edge function
4. If user exists: sets `profiles.demo_access = true`
5. If user doesn't exist: sends invite email
6. User receives approval email with demo link

### Approved User Accesses Demo
1. User signs in and visits `/see-demo`
2. `SeeDemoGated` component checks `demo_access` flag
3. If approved: renders full AI demo
4. If pending: shows "pending approval" message
5. If not signed in: prompts to sign in/sign up

## Security

### Row-Level Security (RLS)
All tables have RLS enabled with strict policies:
- **profiles**: Users can only view/update their own; admins can update any
- **demo_requests**: Admins can select/update all; users can view their own
- **user_roles**: Users can only view their own roles

### Admin Verification
Admin-only functions verify role using security definer function:
```sql
public.has_role(auth.uid(), 'admin')
```
This prevents recursive RLS issues and ensures proper authorization.

### JWT Verification
- `submit-demo-request`: `verify_jwt = false` (public)
- `grant-demo-access`: `verify_jwt = true` (admin only)
- `get-access-state`: `verify_jwt = true` (user only)

## API Examples

### Submit Demo Request
```typescript
const { data, error } = await supabase.functions.invoke('submit-demo-request', {
  body: {
    name: 'John Doe',
    email: 'john@example.com',
    org: 'ACME Healthcare',
    notes: 'Interested in patient scheduling',
  },
});
```

### Grant Access (Admin)
```typescript
const { data, error } = await supabase.functions.invoke('grant-demo-access', {
  body: {
    request_id: 'uuid-here',
  },
});
```

### Check Access State
```typescript
const { data, error } = await supabase.functions.invoke('get-access-state');
// Returns: { demo_access: true/false }
```

## Troubleshooting

### Emails Not Sending
- Check if `RESEND_API_KEY` is set in Supabase secrets
- Verify domain in Resend dashboard
- Check edge function logs for email errors

### Admin Can't Approve Requests
- Ensure admin user has role in `user_roles` table
- Check JWT token is being passed in Authorization header
- Verify `has_role` function exists and works

### User Can't Access Demo After Approval
- Check `profiles.demo_access` is set to `true`
- Ensure user is signed in (check `supabase.auth.getUser()`)
- Clear browser cache and refresh

## Monitoring

Check demo request metrics:
```sql
-- Pending requests
select count(*) from demo_requests where status = 'pending';

-- Approved users
select count(*) from profiles where demo_access = true;

-- Recent approvals
select * from demo_requests 
where status = 'approved' 
order by approved_at desc 
limit 10;
```

## Future Enhancements
- [ ] Time-based access expiration
- [ ] Usage analytics per user
- [ ] Automated approval based on criteria
- [ ] Bulk approval/rejection
- [ ] Demo session recording for sales follow-up
