import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';

const JoinWaitlist = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Waitlist signup:', { fullName, email, role });
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 w-full h-full overflow-hidden flex items-center justify-center p-4"
        style={{ background: 'var(--hero-grad)' }}>
        <Link
          to="/"
          className="absolute top-6 left-6 p-2 rounded-pill transition-colors hover:bg-surface2 text-current"
          style={{ color: 'var(--text-muted)', boxShadow: 'inset 0 0 0 1px var(--hairline)' }}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <Card className="w-full max-w-md border-0 ember-card">
          <CardContent className="text-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-glow" style={{ background: 'var(--chip)' }}>
              <Check className="w-8 h-8 text-mint-core" />
            </div>
            <CardTitle className="text-2xl font-bold" style={{ color: 'var(--text)' }}>You're on the list</CardTitle>
            <CardDescription className="text-lg" style={{ color: 'var(--text-muted)' }}>
              We'll reach out when your cohort opens.
            </CardDescription>
            <div className="text-sm space-y-1 mt-6" style={{ color: 'var(--text-muted)' }}>
              <p>First to know when the pharmacy vertical closes</p>
              <p>No spam — early access updates only</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden flex items-center justify-center p-4 pt-28 pb-10"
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
            <CardTitle className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Join the waitlist</CardTitle>
            <CardDescription style={{ color: 'var(--text-muted)' }}>
              Early access for clinics, labs and pharmacies — first cohort is intentionally small.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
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
                <Label htmlFor="email" style={{ color: 'var(--text)' }}>Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role" style={{ color: 'var(--text)' }}>I am a…</Label>
                <Select value={role} onValueChange={setRole} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="clinic">Clinic / Physician</SelectItem>
                    <SelectItem value="lab">Laboratory</SelectItem>
                    <SelectItem value="pharmacy">Pharmacy</SelectItem>
                    <SelectItem value="patient">Patient</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full">
                Count Me In
              </Button>
            </form>

            <div className="text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              <p>We'll only email you about early access — no spam.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default JoinWaitlist;
