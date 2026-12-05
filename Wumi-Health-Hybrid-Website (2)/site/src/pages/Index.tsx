import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import DashboardPreview from '@/components/DashboardPreview';
import ScrollProgress from '@/components/ScrollProgress';
import NumberFlow from '@number-flow/react';
import { Button } from '@/components/ui/button';
import { BlurFade } from '@/components/magic/BlurFade';
import { BlurText } from '@/components/magic/BlurText';
import { Marquee } from '@/components/magic/Marquee';
import { Magnetic } from '@/components/magic/Magnetic';
import {
  Fingerprint,
  FlaskConical,
  Pill,
  QrCode,
  ScrollText,
  ShieldCheck,
  Stethoscope,
  UserRound,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

/* Home — section grammar deliberately varied: statement hero → product
   preview → editorial rows → real-sequence rail → oversized stats → bento.
   One kicker max; no repeated eyebrow cadence. */

const Index = () => {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Header />

      <Hero variant="trust" />

      {/* Product first — the clinic OS, on one screen */}
      <DashboardPreview />

      {/* How it works — a real sequence on a rail */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <BlurFade className="lg:col-span-4">
              <BlurText as="h2" className="text-h2 mb-6" accentWord="finish">
                Three rails, one loop
              </BlurText>
              <p className="text-lead" style={{ color: 'var(--text-muted)' }}>
                Clinic, labs, pharmacy — three rails writing to a single patient-owned record.
                Every entry lands with a full audit trail.
              </p>
            </BlurFade>

            <div className="lg:col-span-7 lg:col-start-6">
              {[
                {
                  num: '1',
                  icon: UserRound,
                  title: 'Patient checks in by CNIC or QR',
                  desc: 'No queues, no repeated forms. The clinician pulls up the longitudinal timeline — past encounters, results and prescriptions — instantly.',
                },
                {
                  num: '2',
                  icon: Stethoscope,
                  title: 'Clinician documents and prescribes',
                  desc: 'Encounters, e-prescriptions and test orders are written to the shared clinical core, each entry landing on the patient-owned record.',
                },
                {
                  num: '3',
                  icon: FlaskConical,
                  title: 'Labs publish straight to the record',
                  desc: 'Structured results arrive in the lab inbox, publish to the record and notify the patient — no phone calls, no lost paper slips.',
                },
              ].map((step, i) => (
                <BlurFade key={step.num} delay={i * 110}>
                  <div className="rail-step group">
                    <span className="rail-step__num">{step.num}</span>
                    <span className="inline-icon-row mb-3">
                      <step.icon />
                      <h3 className="text-h3" style={{ color: 'var(--text)' }}>{step.title}</h3>
                    </span>
                    <p className="leading-relaxed max-w-xl" style={{ color: 'var(--text-muted)' }}>{step.desc}</p>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value — editorial rows, hairline dividers, no icon boxes */}
      <section className="py-section bg-band grain relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-4">
            <BlurFade className="lg:col-span-5">
              <BlurText as="h2" className="text-h2" accentWord="patient">
                Records that follow the patient
              </BlurText>
            </BlurFade>
            <BlurFade delay={100} className="lg:col-span-6 lg:col-start-7 self-end">
              <p className="text-lead" style={{ color: 'var(--text-muted)' }}>
                In most of Pakistan, a patient's medical history lives in paper files and shopping
                bags — or nowhere at all. Wumi replaces that with one record the patient owns and
                every provider they choose can act on.
              </p>
            </BlurFade>
          </div>

          <div>
            {[
              {
                num: '01',
                icon: Fingerprint,
                title: 'CNIC-anchored identity',
                desc: 'Every record anchors to the patient\'s CNIC with a scannable QR health card — the same ID they already carry, verified at every encounter. No registration queues, no repeated forms.',
                meta: 'Identity core — live',
              },
              {
                num: '02',
                icon: ShieldCheck,
                title: 'Consent-governed access',
                desc: 'The patient decides who sees what. Permissions are enforced in the database itself — role defaults plus per-patient grants, and denial always wins over any override.',
                meta: 'Enforced in row-level security',
              },
              {
                num: '03',
                icon: ScrollText,
                title: 'Security designed first',
                desc: '748 passing database security assertions, an immutable append-only audit trail across 26 tables, and free-text PHI encrypted at rest. The foundation shipped before the features.',
                meta: 'Foundation-first architecture',
              },
            ].map((row, i) => (
              <BlurFade key={row.num} delay={i * 90}>
                <div className="edit-row group">
                  <div>
                    <span className="inline-icon-row mb-3">
                      <row.icon />
                      <h3 className="text-h3" style={{ color: 'var(--text)' }}>{row.title}</h3>
                    </span>
                    <p className="mono text-xs mt-2 md:hidden" style={{ color: 'var(--text-muted)' }}>{row.meta}</p>
                  </div>
                  <div className="self-center">
                    <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>{row.desc}</p>
                    <p className="mono text-xs mt-3 hidden md:block" style={{ color: 'var(--grad-text)' }}>{row.meta}</p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Build status — the drenched moment: acid block on dark canvas */}
      <section className="py-20 bg-canvas relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <BlurFade>
            <div className="acid-block rounded-card p-12 md:p-16">
              <div className="grid grid-cols-2 md:grid-cols-4">
                {[
                  { value: 6, suffix: '/13', label: 'Build phases closed', meta: 'measured against the repository' },
                  { value: 40, label: 'Tables under row-level security' },
                  { value: 748, label: 'Database security assertions passing' },
                  { value: 26, label: 'Tables with immutable audit' },
                ].map((s, i) => (
                  <BlurFade key={s.label} delay={i * 80}>
                    <div className="stat-cell">
                      <NumberFlow
                        value={s.value}
                        className="mono text-6xl md:text-7xl font-medium mb-3"
                        style={{ color: 'var(--acid-ink)' }}
                        suffix={s.suffix}
                        transformTiming={{ duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                      />
                      <div className="text-sm mt-2" style={{ color: 'var(--acid-ink-muted)' }}>
                        {s.label}
                        {s.meta && <span className="mono text-xs block mt-1">{s.meta}</span>}
                      </div>
                    </div>
                  </BlurFade>
                ))}
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Modules — bento, inline icons, varied spans */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Different header device than value section: hairline-topped, h2 left,
              mono annotation right — no copy-paste rhythm */}
          <div className="border-t pt-10 mb-12" style={{ borderColor: 'var(--hairline)' }}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <BlurFade className="lg:col-span-6">
                <BlurText as="h2" className="text-h2" accentWord="live">
                  What's live today
                </BlurText>
              </BlurFade>
              <BlurFade delay={100} className="lg:col-span-5 lg:col-start-8">
                <p className="text-lead mb-3" style={{ color: 'var(--text-muted)' }}>
                  Six of thirteen phases closed. Each new module inherits the same security core —
                  scheduling, billing, messaging and analytics are next, and not claimed as shipped.
                </p>
                <p className="mono text-xs" style={{ color: 'var(--grad-text)' }}>
                  security core inherited by every module
                </p>
              </BlurFade>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {[
              { icon: QrCode, title: 'Identity & Authorization', desc: 'CNIC-anchored identity with QR health cards, nine roles with database-enforced permissions, MFA before role routing.', status: 'Live', span: 'lg:col-span-2' },
              { icon: ScrollText, title: 'FHIR-aligned Clinical Core', desc: 'Encounters, e-prescribing and test orders on a standards-aligned clinical core with consent built into row-level security.', status: 'Live', span: 'lg:col-span-2' },
              { icon: UserRound, title: 'Patient Longitudinal Record', desc: 'A lifetime timeline with trends and a PIN-gated vault for sensitive entries — the record the patient holds.', status: 'Live', span: 'lg:col-span-2' },
              { icon: Stethoscope, title: 'Clinician Workflow', desc: 'CNIC/QR lookup, encounter documentation, uploads and prescribing in one clinical loop.', status: 'Live', span: 'lg:col-span-3' },
              { icon: FlaskConical, title: 'Labs Vertical', desc: 'Realtime order inbox, structured results, publish-to-record with patient notification.', status: 'Live', span: 'lg:col-span-3' },
              { icon: Pill, title: 'Pharmacy Rail', desc: 'Prescriptions flow to dispensing with a fail-closed drug-interaction checker; dispense events land back on the record. The last rail before the first cohort goes live.', status: 'In flight', span: 'lg:col-span-6', featured: true },
            ].map((feature, i) => (
              <BlurFade key={feature.title} delay={i * 70} className={feature.span}>
                <div
                  className={`ember-card ember-card-hover p-7 h-full${feature.featured ? ' card-shine' : ''}`}
                  style={feature.featured ? { boxShadow: 'inset 0 0 0 1px var(--brand-ring), var(--lift-md)' } : undefined}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-icon-row">
                      <feature.icon />
                      <h3 className="text-lg font-semibold" style={{ color: 'var(--text)' }}>{feature.title}</h3>
                    </span>
                    <span className="mono text-xs flex items-center gap-2 shrink-0" style={{ color: 'var(--text-muted)' }}>
                      <span className="status-dot" style={{ background: feature.status === 'Live' ? 'var(--color-brand-300)' : 'var(--signal-tide)' }} />
                      {feature.status}
                    </span>
                  </div>
                  <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>{feature.desc}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Ticker strip — real product phrases, no logos. Odd muted, even acid. */}
      <Marquee
        duration={30}
        className="py-6 bg-deep"
        items={[
          'One record',
          'CNIC-anchored',
          'Consent-governed',
          'Clinic OS',
          'Labs on rails',
          'Pharmacy rail in flight',
          'Immutable audit',
          'Patient-owned',
        ].map((t, i) => (
          <span
            key={t}
            className="mono text-sm uppercase tracking-widest"
            style={{ color: i % 2 === 0 ? 'var(--text-muted)' : 'var(--color-brand-300)' }}
          >
            {t}
          </span>
        ))}
      />

      {/* Closing statement + CTA — gets the tide-glow atmosphere */}
      <section className="py-section bg-band grain relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="spotlight spotlight--a" style={{ opacity: 0.8 }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <BlurFade>
            <BlurText
              as="h2"
              className="max-w-3xl mb-10 [font-size:clamp(34px,5vw,60px)] leading-[1.12] tracking-[-0.01em]"
              accentWord="talk"
              stagger={60}
            >
              If you run a clinic, a lab, or a pharmacy — talk to us
            </BlurText>
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <Magnetic strength={9}>
                <Link to="/request-demo">
                  <Button variant="hero" size="xl" className="group btn-shine">
                    Request a demo
                    <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </Magnetic>
              <Link to="/contact" className="link-slide inline-flex items-center text-base font-medium py-3" style={{ color: 'var(--text)' }}>
                Or write to the founders
                <ArrowRight className="icon-nudge ml-2 h-4 w-4" style={{ color: 'var(--grad-text)' }} />
              </Link>
            </div>
          </BlurFade>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
