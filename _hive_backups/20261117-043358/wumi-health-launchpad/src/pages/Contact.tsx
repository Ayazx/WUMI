import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { BlurText } from '@/components/magic/BlurText';
import { BlurFade } from '@/components/magic/BlurFade';
import { Magnetic } from '@/components/magic/Magnetic';
import { ArrowRight, ShieldCheck, Building2, FlaskConical, Pill } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { FormField, DsInput, DsTextarea, DsSelect, AlertBanner } from '@/components/ds';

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
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    type: '',
    message: ''
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');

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
    setSubmitError('');
    try {
      const { error } = await supabase.functions.invoke('submit-contact', {
        body: {
          name: formData.name,
          email: formData.email,
          organization: formData.organization,
          persona: formData.type,
          message: formData.message,
        },
      });
      if (error) throw new Error(error.message);
      setSent(true);
      setFormData({ name: '', email: '', organization: '', type: '', message: '' });
      setErrors({});
    } catch {
      setSubmitError('Could not reach the server. Write the same message to hello@wumihealth.com — we read every line.');
    } finally {
      setSending(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const setPersona = (value: string) => {
    setFormData(prev => ({ ...prev, type: prev.type === value ? '' : value }));
    setErrors(prev => ({ ...prev, type: undefined }));
    setSubmitError('');
  };
  const handleSelect = (value: string) => {
    setFormData(prev => ({ ...prev, type: value }));
    setErrors(prev => ({ ...prev, type: undefined }));
    setSubmitError('');
  };


  if (sent) {
    return (
      <div className="min-h-screen">
        <Header />
        <section className="pt-40 pb-24">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <div className="rounded-card p-10 text-center" style={{ background: 'var(--surface)', boxShadow: 'inset 0 0 0 1px var(--brand-ring)' }}>
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full" style={{ background: 'color-mix(in srgb, var(--color-brand-500) 14%, transparent)' }}>
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="var(--color-brand-500)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4.5 12.5l5 5L20 6.5" />
                </svg>
              </div>
              <h1 className="text-h2 mb-3" style={{ color: 'var(--text)' }}>In the founders' inbox.</h1>
              <p className="text-lead mb-8" style={{ color: 'var(--text-muted)' }}>
                We'll reply within two working days. No auto-sequences.
              </p>
              <Button variant="sec" onClick={() => setSent(false)}>Send another</Button>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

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
                {submitError && (
                  <AlertBanner
                    tone="error"
                    title="Message did not send"
                    onDismiss={() => setSubmitError('')}
                  >
                    {submitError}
                  </AlertBanner>
                )}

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
                    <DsSelect
                      value={formData.type}
                      invalid={!!errors.type}
                      aria-describedby={errors.type ? 'type-error' : undefined}
                      onChange={(e) => handleSelect(e.target.value)}
                      className="max-w-xs"
                    >
                      <option value="" disabled>Or pick another role</option>
                      <option value="clinic">Clinic / Physician</option>
                      <option value="lab">Laboratory</option>
                      <option value="pharmacy">Pharmacy</option>
                      <option value="patient">Patient — early access</option>
                      <option value="partnership">Partnership / Integration</option>
                      <option value="investor">Investor</option>
                      <option value="general">General Inquiry</option>
                    </DsSelect>
                    {errors.type && (
                      <p id="type-error" role="alert" className="mt-1.5 ms-0 text-sm" style={{ color: 'var(--signal-alert)' }}>{errors.type}</p>
                    )}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormField label="Your name" htmlFor="contact-name" required error={errors.name}>
                    <DsInput
                      id="contact-name"
                      required
                      autoComplete="name"
                      value={formData.name}
                      invalid={!!errors.name}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                  </FormField>
                  <FormField label="Work email" htmlFor="contact-email" required error={errors.email}>
                    <DsInput
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      invalid={!!errors.email}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                  </FormField>
                </div>

                <FormField label="Clinic / lab / pharmacy name" htmlFor="contact-org">
                  <DsInput
                    id="contact-org"
                    autoComplete="organization"
                    value={formData.organization}
                    onChange={(e) => handleChange('organization', e.target.value)}
                  />
                </FormField>

                <FormField
                  label="What do you run, and what hurts?"
                  htmlFor="contact-message"
                  required
                  error={errors.message}
                >
                  <DsTextarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="e.g. 2-room clinic in Lahore, 40 patients a day, records on paper."
                    value={formData.message}
                    invalid={!!errors.message}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    onChange={(e) => handleChange('message', e.target.value)}
                  />
                </FormField>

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
