import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Check, Loader2, MailCheck } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

function AfterSignup({ email }: { email: string }) {
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const resend = async () => {
    setSending(true); setMsg(null); setErr(null);
    const { error } = await supabase.auth.resend({ type: 'signup', email });
    setSending(false);
    if (error) setErr(error.message);
    else setMsg('Verification email sent. Please check your inbox.');
  };

  return (
    <div className="fixed inset-0 w-full h-full overflow-auto flex items-start justify-center p-4 pt-28 pb-10"
      style={{ background: 'var(--hero-grad)' }}>
      <Card className="w-full max-w-md border-0 ember-card my-auto">
        <CardContent className="text-center py-12 space-y-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-glow" style={{ background: 'var(--chip)' }}>
            <MailCheck className="w-8 h-8 text-mint-core" />
          </div>
          <CardTitle className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Check your email</CardTitle>
          <CardDescription style={{ color: 'var(--text-muted)' }}>
            We sent a verification link to <strong>{email}</strong>. Click it to activate your account.
          </CardDescription>

          <div className="mt-4 space-y-3">
            <div className="flex gap-3 justify-center flex-wrap">
              <button
                className="link-slide text-sm underline text-primary"
                onClick={resend}
                disabled={sending}
              >
                {sending ? 'Resending…' : 'Resend verification email'}
              </button>
              <a
                href="https://mail.google.com"
                className="link-slide text-sm underline"
                style={{ color: 'var(--text-muted)' }}
                target="_blank"
                rel="noreferrer"
              >
                Open Gmail
              </a>
              <a
                href="https://outlook.live.com"
                className="link-slide text-sm underline"
                style={{ color: 'var(--text-muted)' }}
                target="_blank"
                rel="noreferrer"
              >
                Open Outlook
              </a>
            </div>
            {msg && <div className="text-sm" style={{ color: 'var(--color-brand-core)' }}>{msg}</div>}
            {err && <div className="text-sm" style={{ color: 'var(--color-danger, #f07575)' }}>{err}</div>}
          </div>

          <Link to="/signin" className="inline-block mt-6">
            <Button variant="outline">Go to Sign In</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}

const SignUp = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/signin`,
        data: {
          full_name: fullName,
        },
      },
    });

    setLoading(false);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Sign up failed',
        description: error.message,
      });
      return;
    }

    setIsSubmitted(true);
  };

  const passwordRequirements = {
    length: password.length >= 8,
    hasLetter: /[a-zA-Z]/.test(password),
    hasNumber: /\d/.test(password)
  };

  const isPasswordValid = Object.values(passwordRequirements).every(Boolean);

  if (isSubmitted) {
    return <AfterSignup email={email} />;
  }

  return (
    <div className="fixed inset-0 w-full h-full overflow-auto flex items-start justify-center p-4 pt-28 pb-10"
      style={{ background: 'var(--hero-grad)' }}>
      <div className="w-full max-w-md">
        <Card className="border-0 ember-card">
          <CardHeader className="text-center space-y-1">
            <CardTitle className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Create your account</CardTitle>
            <CardDescription style={{ color: 'var(--text-muted)' }}>
              For clinicians and staff at onboarded clinics
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName" style={{ color: 'var(--text)' }}>Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" style={{ color: 'var(--text)' }}>Work Email</Label>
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

                {password && (
                  <div className="text-xs space-y-1 mt-2">
                    <p className="mb-1" style={{ color: 'var(--text-muted)' }}>Password requirements:</p>
                    <div className="space-y-1">
                      {[
                        { ok: passwordRequirements.length, label: 'At least 8 characters' },
                        { ok: passwordRequirements.hasLetter, label: 'Contains letters' },
                        { ok: passwordRequirements.hasNumber, label: 'Contains numbers' },
                      ].map((req) => (
                        <div key={req.label} className="flex items-center gap-2"
                          style={{ color: req.ok ? 'var(--color-brand-core)' : 'var(--text-muted)' }}>
                          <div className="w-1.5 h-1.5 rounded-pill"
                            style={{ background: req.ok ? 'var(--color-brand-core)' : 'var(--hairline)' }} />
                          {req.label}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={!isPasswordValid || loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating account…
                  </>
                ) : (
                  'Create Account'
                )}
              </Button>
            </form>

            <div className="text-center">
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Already have an account?{' '}
                <Link to="/signin" className="text-primary font-medium transition-colors hover:brightness-110">
                  Sign In
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignUp;
