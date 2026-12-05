import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';

export default function AuthDebug() {
  const { user, loading } = useAuth();
  const [session, setSession] = useState<unknown>(null);
  const [profile, setProfile] = useState<unknown>(null);
  const [roles, setRoles] = useState<unknown[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    const fetchDebugData = async () => {
      // Get session
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);

      if (!user) return;

      // Get profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      setProfile(profileData);

      // Get roles
      const { data: rolesData } = await supabase
        .from('user_roles')
        .select('*')
        .eq('user_id', user.id);
      setRoles(rolesData || []);

      // Check admin
      const { data: adminCheck } = await supabase.rpc('has_role', {
        _user_id: user.id,
        _role: 'admin'
      });
      setIsAdmin(adminCheck);
    };

    fetchDebugData();
  }, [user]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto p-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">Auth Debug Information</h1>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Auth State</CardTitle>
              <CardDescription>Current authentication loading state</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg overflow-auto">
                {JSON.stringify({ loading, authenticated: !!user }, null, 2)}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>User Object</CardTitle>
              <CardDescription>Current user from useAuth hook</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg overflow-auto max-h-96">
                {JSON.stringify(user, null, 2)}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Session Object</CardTitle>
              <CardDescription>Current session from Supabase</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg overflow-auto max-h-96">
                {JSON.stringify(session, null, 2)}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Profile Data</CardTitle>
              <CardDescription>User profile from profiles table</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg overflow-auto">
                {JSON.stringify(profile, null, 2)}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>User Roles</CardTitle>
              <CardDescription>Roles from user_roles table</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg overflow-auto">
                {JSON.stringify(roles, null, 2)}
              </pre>
              <div className="mt-4">
                <p className="text-sm font-medium">
                  is_admin (from has_role RPC): {isAdmin === null ? 'checking...' : String(isAdmin)}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Environment</CardTitle>
              <CardDescription>Supabase configuration</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg overflow-auto">
                {JSON.stringify({
                  VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
                  VITE_SUPABASE_ANON_KEY_SET: !!import.meta.env.VITE_SUPABASE_ANON_KEY,
                  origin: window.location.origin
                }, null, 2)}
              </pre>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button onClick={() => window.location.reload()}>Refresh Page</Button>
            <Button variant="outline" onClick={() => supabase.auth.getSession()}>Refresh Session</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
