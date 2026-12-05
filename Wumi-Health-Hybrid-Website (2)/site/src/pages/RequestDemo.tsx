import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const RequestDemo = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('submit-demo-request', {
        body: {
          name: fullName,
          email: email,
          org: company,
          notes: message,
        },
      });

      if (error) throw error;

      console.log('Demo request submitted:', data);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting demo request:', error);
      toast({
        title: 'Error',
        description: 'Failed to submit demo request. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 w-full h-full overflow-auto flex items-start justify-center p-4 pt-28 pb-10"
        style={{ background: 'var(--hero-grad)' }}>
        <div className="w-full max-w-lg my-auto">
          <Link
            to="/"
            className="inline-flex p-2 rounded-pill mb-4 transition-colors hover:bg-surface2"
            style={{ color: 'var(--text-muted)', boxShadow: 'inset 0 0 0 1px var(--hairline)' }}
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <Card className="border-0 ember-card">
            <CardContent className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-glow" style={{ background: 'var(--chip)' }}>
                <Check className="w-8 h-8 text-mint-core" />
              </div>
              <CardTitle className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Thanks — your request is in</CardTitle>
              <CardDescription className="text-lg" style={{ color: 'var(--text-muted)' }}>
                We'll reach out to schedule your walkthrough.
              </CardDescription>
              <div className="text-sm space-y-1 mt-6" style={{ color: 'var(--text-muted)' }}>
                <p>Replies within two working days</p>
                <p>No spam, product updates only</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 w-full h-full overflow-auto flex items-start justify-center p-4 pt-28 pb-10"
      style={{ background: 'var(--hero-grad)' }}>
      <div className="w-full max-w-lg">
        <Link
          to="/"
          className="inline-flex p-2 rounded-pill mb-4 transition-colors hover:bg-surface2"
          style={{ color: 'var(--text-muted)', boxShadow: 'inset 0 0 0 1px var(--hairline)' }}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <Card className="border-0 ember-card">
          <CardHeader className="text-center space-y-1">
            <CardTitle className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Request a demo</CardTitle>
            <CardDescription style={{ color: 'var(--text-muted)' }}>
              See the clinical loop end-to-end: check-in by CNIC, encounters, e-prescribing, lab results.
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
                <Label htmlFor="company" style={{ color: 'var(--text)' }}>Clinic / Lab / Organization</Label>
                <Input
                  id="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" style={{ color: 'var(--text)' }}>
                  Anything specific you'd like us to cover? <span style={{ color: 'var(--text-muted)' }}>(Optional)</span>
                </Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting…
                  </>
                ) : (
                  'Show Me the Demo'
                )}
              </Button>
            </form>

            <div className="text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              <p>We'll get back to you within two working days</p>
              <p>No spam, product updates only</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RequestDemo;
