import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setNeedsVerification(false);
    setMsg(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      // Check if email needs verification
      const notConfirmed = /confirm|verification|email not confirmed/i.test(error.message);
      if (notConfirmed) {
        setNeedsVerification(true);
        toast({
          variant: 'destructive',
          title: 'Email not verified',
          description: 'Please verify your email to continue.',
        });
        return;
      }

      toast({
        variant: 'destructive',
        title: 'Sign in failed',
        description: error.message,
      });
      return;
    }

    toast({
      title: 'Success!',
      description: 'You have been signed in.',
    });

    navigate('/');
  };

  const resendVerification = async () => {
    setSending(true); setMsg(null);
    const { error } = await supabase.auth.resend({ type: 'signup', email });
    setSending(false);
    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    } else {
      setMsg('Verification email sent. Check your inbox.');
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full overflow-auto flex items-start justify-center p-4 pt-28 pb-10"
      style={{ background: 'var(--hero-grad)' }}>
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex p-2 rounded-pill mb-4 transition-colors hover:bg-surface2"
          style={{ color: 'var(--text-muted)', boxShadow: 'inset 0 0 0 1px var(--hairline)' }}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <Card className="border-0 ember-card">
          <CardHeader className="text-center space-y-1">
            <CardTitle className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Welcome back</CardTitle>
            <CardDescription style={{ color: 'var(--text-muted)' }}>
              Sign in to your Wumi Health workspace
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" style={{ color: 'var(--text)' }}>Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" style={{ color: 'var(--text)' }}>Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pr-12"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                    ) : (
                      <Eye className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                    )}
                  </Button>
                </div>
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in…
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>

              {needsVerification && (
                <div className="text-center space-y-2">
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Didn't get the email?{' '}
                    <button
                      className="text-primary underline font-medium"
                      onClick={resendVerification}
                      disabled={sending}
                      type="button"
                    >
                      {sending ? 'Resending…' : 'Resend verification'}
                    </button>
                  </p>
                  {msg && <div className="text-sm" style={{ color: 'var(--color-brand-core)' }}>{msg}</div>}
                </div>
              )}
            </form>

            <div className="text-center space-y-4">
              <Link
                to="/contact"
                className="link-slide text-sm font-medium transition-colors hover:text-mint-core"
                style={{ color: 'var(--text-muted)' }}
              >
                Trouble signing in?
              </Link>

              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Don't have an account?{' '}
                <Link to="/signup" className="text-primary font-medium transition-colors hover:brightness-110">
                  Sign Up
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignIn;
