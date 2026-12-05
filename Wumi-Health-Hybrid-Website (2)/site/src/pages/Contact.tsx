import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { BlurText } from '@/components/magic/BlurText';
import { BlurFade } from '@/components/magic/BlurFade';
import { Magnetic } from '@/components/magic/Magnetic';
import { ArrowRight, ShieldCheck, Building2, FlaskConical, Pill } from 'lucide-react';
import { useState } from 'react';

type Errors = Partial<Record<'name' | 'email' | 'type' | 'message', string>>;

const PERSONAS = [
  { value: 'clinic', label: 'I run a clinic', icon: Building2 },
  { value: 'lab', label: 'I run a lab', icon: FlaskConical },
  { value: 'pharmacy', label: 'I run a pharmacy', icon: Pill },
];

const STEPS = [
  {
    n: '01',
    title: 'We reply within two working days',
    body: 'A human reads your message — the founders, not a pipeline. No auto-sequences.',
  },
  {
    n: '02',
    title: 'A 20-minute call',
    body: 'You walk us through your day. We walk you through what Wumi would change in it.',
  },
  {
    n: '03',
    title: 'A scoped pilot proposal',
    body: 'One page: what we deploy, what it costs, what we measure. You decide from there.',
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    type: '',
    message: ''
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!formData.name.trim()) next.name = 'Tell us who you are.';
    if (!formData.email.trim()) next.email = 'We need somewhere to reply.';
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) next.email = 'That email does not look right.';
    if (!formData.type) next.type = 'Pick the closest match.';
    if (!formData.message.trim()) next.message = 'Say what you run and what hurts.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSending(true);
    console.log('Form submitted:', formData);
    await new Promise((r) => setTimeout(r, 700));
    setSending(false);
    toast({
      title: 'Message received.',
      description: "We'll reply within two working days.",
    });
    setFormData({ name: '', email: '', organization: '', type: '', message: '' });
    setErrors({});
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const setPersona = (value: string) => {
    setFormData(prev => ({ ...prev, type: prev.type === value ? '' : value }));
    setErrors(prev => ({ ...prev, type: undefined }));
  };

  const err = (field: keyof Errors) => errors[field] ? 'true' as const : undefined;
  const fieldError = (field: keyof Errors) =>
    errors[field] ? (
      <p id={`${field}-error`} role="alert" className="text-sm mt-1.5" style={{ color: 'var(--signal-alert)' }}>
        {errors[field]}
      </p>
    ) : null;

  const inputStyle = { background: 'var(--surface)', borderColor: 'var(--band)' } as const;

  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-12 lg:gap-16 items-start">

            {/* Left rail — statement + honest channels */}
            <div className="lg:sticky lg:top-28">
              <div className="eyebrow-chip mb-6">Contact</div>
              <h1 className="text-h1 leading-[1.05] mb-6" style={{ color: 'var(--text)' }}>
                <BlurText as="span" accentWord="run.">
                  Tell us what you run.
                </BlurText>
              </h1>
              <BlurFade delay={200}>
                <p className="text-lead mb-10 max-w-md" style={{ color: 'var(--text-muted)' }}>
                  We'll show you what Wumi changes on day one — before you commit an hour to us.
                </p>
              </BlurFade>

              <BlurFade delay={300}>
                <div className="rounded-card p-6 max-w-md" style={{ background: 'var(--surface)', boxShadow: 'inset 0 0 0 1px var(--brand-ring)' }}>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: 'var(--color-brand-core)' }} />
                    <div>
                      <p className="font-semibold text-sm mb-1" style={{ color: 'var(--text)' }}>
                        No form talk goes further
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        What you write stays between us. Your patient data never touches this page — it
                        never leaves your systems until you put it there.
                      </p>
                    </div>
                  </div>
                </div>
              </BlurFade>
            </div>

            {/* Right — the form is THE channel */}
            <div className="ember-card p-6 sm:p-8">
              <h2 className="text-h3 font-semibold mb-1" style={{ color: 'var(--text)' }}>
                <BlurText as="span">One message is enough.</BlurText>
              </h2>
              <p className="text-sm mb-7" style={{ color: 'var(--text-muted)' }}>
                Skip the pitch. Tell us your operation and your bottleneck.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">

                {/* Persona quick-select */}
                <fieldset>
                  <legend className="text-sm font-medium mb-3" style={{ color: 'var(--text-muted)' }}>
                    Who's asking? <span aria-hidden="true" style={{ color: 'var(--signal-alert)' }}>*</span>
                  </legend>
                  <div role="radiogroup" aria-label="Who's asking" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PERSONAS.map(({ value, label, icon: Icon }) => {
                      const active = formData.type === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setPersona(value)}
                          className="press flex flex-col items-start gap-2 p-4 rounded-card text-left min-h-[72px] transition-colors"
                          style={{
                            background: active ? 'var(--chip)' : 'var(--surface)',
                            boxShadow: active ? 'inset 0 0 0 2px var(--color-brand-core)' : 'inset 0 0 0 1px var(--brand-ring)',
                            color: active ? 'var(--text)' : 'var(--text-muted)',
                          }}
                        >
                          <Icon className="h-5 w-5" style={{ color: active ? 'var(--color-brand-core)' : 'var(--text-muted)' }} aria-hidden="true" />
                          <span className="text-sm font-medium">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3">
                    <Select value={formData.type} onValueChange={(value) => handleChange('type', value)}>
                      <SelectTrigger
                        aria-invalid={err('type')}
                        aria-describedby={errors.type ? 'type-error' : undefined}
                        className="w-full max-w-xs"
                        style={inputStyle}
                      >
                        <SelectValue placeholder="Or pick another role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="clinic">Clinic / Physician</SelectItem>
                        <SelectItem value="lab">Laboratory</SelectItem>
                        <SelectItem value="pharmacy">Pharmacy</SelectItem>
                        <SelectItem value="patient">Patient — early access</SelectItem>
                        <SelectItem value="partnership">Partnership / Integration</SelectItem>
                        <SelectItem value="investor">Investor</SelectItem>
                        <SelectItem value="general">General Inquiry</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldError('type')}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                      Your name <span aria-hidden="true" style={{ color: 'var(--signal-alert)' }}>*</span>
                    </label>
                    <Input
                      id="contact-name"
                      required
                      autoComplete="name"
                      className="text-base py-3.5"
                      style={inputStyle}
                      value={formData.name}
                      aria-invalid={err('name')}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                    {fieldError('name')}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                      Work email <span aria-hidden="true" style={{ color: 'var(--signal-alert)' }}>*</span>
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      className="text-base py-3.5"
                      style={inputStyle}
                      value={formData.email}
                      aria-invalid={err('email')}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                    {fieldError('email')}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-org" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                    Clinic / lab / pharmacy name
                  </label>
                  <Input
                    id="contact-org"
                    autoComplete="organization"
                    className="text-base py-3.5"
                    style={inputStyle}
                    value={formData.organization}
                    onChange={(e) => handleChange('organization', e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                    What do you run, and what hurts? <span aria-hidden="true" style={{ color: 'var(--signal-alert)' }}>*</span>
                  </label>
                  <Textarea
                    id="contact-message"
                    required
                    rows={5}
                    className="text-base"
                    style={inputStyle}
                    placeholder="e.g. 2-room clinic in Lahore, 40 patients a day, records on paper."
                    value={formData.message}
                    aria-invalid={err('message')}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    onChange={(e) => handleChange('message', e.target.value)}
                  />
                  {fieldError('message')}
                </div>

                <Magnetic strength={6} className="block">
                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    disabled={sending}
                    className="btn-shine w-full"
                  >
                    {sending ? 'Sending…' : 'Send it to the founders'}
                    {!sending && <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />}
                  </Button>
                </Magnetic>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* What happens next — numbered rail */}
      <section className="pb-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-h3 font-semibold mb-10" style={{ color: 'var(--text)' }}>
            <BlurText as="span" accentWord="next">What happens after you hit send.</BlurText>
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 list-none p-0 m-0">
            {STEPS.map((step, i) => (
              <BlurFade key={step.n} delay={i * 120}>
                <li
                  className="h-full pt-6 pl-6 relative"
                  style={{ borderTop: '1px solid var(--brand-ring)' }}
                >
                  <span
                    className="mono absolute top-5 left-0 text-sm font-medium"
                    style={{ color: 'var(--color-brand-core)' }}
                    aria-hidden="true"
                  >
                    {step.n}
                  </span>
                  <h3 className="font-semibold text-base mb-2" style={{ color: 'var(--text)' }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{step.body}</p>
                </li>
              </BlurFade>
            ))}
          </ol>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
