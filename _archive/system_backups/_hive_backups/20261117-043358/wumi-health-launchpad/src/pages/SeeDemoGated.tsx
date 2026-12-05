import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import SeeDemo from './SeeDemo';

const SeeDemoGated = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  useEffect(() => {
    let mounted = true;

    const checkAccess = async () => {
      if (!user) {
        if (mounted) {
          setHasAccess(false);
          setIsLoading(false);
        }
        return;
      }

      try {
        const { data, error } = await supabase.functions.invoke('get-access-state');
        
        if (mounted) {
          if (error) {
            console.error('Error checking access:', error);
            setHasAccess(false);
          } else if (data?.demo_access) {
            setHasAccess(true);
          } else {
            setHasAccess(false);
          }
        }
      } catch (error) {
        console.error('Error in checkAccess:', error);
        if (mounted) {
          setHasAccess(false);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    checkAccess();

    return () => {
      mounted = false;
    };
  }, [user]);

  // If loading, show loader
  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-b from-background to-accent/5">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  // If user has access, show the demo
  if (user && hasAccess) {
    return <SeeDemo />;
  }

  // If not signed in, show sign-in prompt
  if (!user) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-b from-background to-accent/5 p-6">
        <Link 
          to="/" 
          className="absolute top-6 left-6 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-all"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        
        <Card className="w-full max-w-lg">
          <CardHeader className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">Sign In to Access Demo</CardTitle>
            <CardDescription className="text-lg">
              Please sign in to access the AI-powered HMIS demo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              className="w-full" 
              size="lg"
              onClick={() => navigate('/signin')}
            >
              Sign In
            </Button>
            <Button 
              className="w-full" 
              variant="outline" 
              size="lg"
              onClick={() => navigate('/signup')}
            >
              Create Account
            </Button>
            <div className="text-center pt-4">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link to="/request-demo" className="text-primary hover:underline font-medium">
                  Request Demo Access
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // If signed in but no access, show pending/request state
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-b from-background to-accent/5 p-6">
      <Link 
        to="/" 
        className="absolute top-6 left-6 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-all"
      >
        <ArrowLeft className="h-5 w-5" />
      </Link>
      
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center space-y-4">
          <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8 text-amber-600" />
          </div>
          <CardTitle className="text-2xl font-bold">Demo Access Pending</CardTitle>
          <CardDescription className="text-lg">
            Thanks! Your request is pending approval.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <p className="text-sm text-muted-foreground text-center">
              Signed in as: <span className="font-medium text-foreground">{user?.email}</span>
            </p>
            <p className="text-sm text-muted-foreground text-center">
              We'll notify you within 24 hours once your access is approved.
            </p>
          </div>
          
          <div className="flex gap-2">
            <Button 
              className="flex-1" 
              variant="outline"
              onClick={() => navigate('/request-demo')}
            >
              View Request Details
            </Button>
            <Button 
              className="flex-1" 
              variant="ghost"
              onClick={signOut}
            >
              Sign Out
            </Button>
          </div>
          
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              No spam, just product love
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SeeDemoGated;
