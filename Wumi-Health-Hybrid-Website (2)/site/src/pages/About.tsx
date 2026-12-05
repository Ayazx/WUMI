import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { BlurText } from '@/components/magic/BlurText';
import { BlurFade } from '@/components/magic/BlurFade';
import { Magnetic } from '@/components/magic/Magnetic';

const founders = [
  {
    initials: 'MM',
    name: 'Muhammed Musa',
    role: 'Founder & CEO',
    note: 'Ph.D. in Computer Science. Leads all of Wumi\'s engineering.',
  },
  {
    initials: 'AA',
    name: 'Ayaz Ahmed Awan, MD',
    role: 'Co-founder',
    note: 'Practicing physician. Every clinical workflow passes through clinician judgment before it ships.',
  },
];

const problems = [
  {
    n: '01',
    title: 'Records travel in shopping bags',
    body: 'Patients carry their own history — loose papers, folded reports, plastic folders. Lose the bag, lose the record.',
  },
  {
    n: '02',
    title: 'Every visit starts from zero',
    body: 'New clinic, new form, same questions. Allergies, past surgeries, last prescription — retold from memory or not at all.',
  },
  {
    n: '03',
    title: 'Lab results never reach the record',
    body: 'A report gets printed, handed over, filed at home. The treating clinician may never see it — and the next one certainly won’t.',
  },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* 1 — Opening statement: left-set serif, one hot-word, no chips */}
      <section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-h1 max-w-4xl mb-8" style={{ color: 'var(--text)' }}>
            <BlurText as="span" stagger={55}>
              An engineer and a physician, building the record that
            </BlurText>{' '}
            <span className="hot-word">follows</span>{' '}
            <span>the patient.</span>
          </h1>
          <BlurFade delay={260}>
            <p className="text-lead max-w-2xl" style={{ color: 'var(--text-muted)' }}>
              We know each other because we grew up together. We built Wumi because the
              system we grew up around still loses people’s histories.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* 2 — The problem: asymmetric 12-col, numbered editorial rows */}
      <section className="py-section bg-band grain relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <BlurText
                  as="h2"
                  className="text-h2 mb-6"
                  accentWord="travel"
                >
                  Paper doesn’t travel
                </BlurText>
                <BlurFade delay={200}>
                  <p className="text-lead max-w-md" style={{ color: 'var(--text-muted)' }}>
                    The clinicians Pakistan trains. The engineers Pakistan exports. A paper
                    folder sits between them — and it breaks the chain every single time.
                  </p>
                </BlurFade>
              </div>
            </div>
            <div className="lg:col-span-7">
              {problems.map((p, i) => (
                <BlurFade key={p.n} delay={i * 120}>
                  <div className="flex gap-6 sm:gap-10 py-8 border-t" style={{ borderColor: 'var(--hairline)' }}>
                    <span className="mono text-sm shrink-0 pt-1" style={{ color: 'var(--grad-text)' }}>{p.n}</span>
                    <div>
                      <h3 className="text-h3 mb-3" style={{ color: 'var(--text)' }}>{p.title}</h3>
                      <p className="text-body max-w-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>{p.body}</p>
                    </div>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Founders: monograms, fact rows, real stakes only */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurText
            as="h2"
            className="text-h2 max-w-3xl mb-10"
            accentWord="record"
          >
            Two people, one shared record
          </BlurText>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl lg:max-w-none">
            {founders.map((f, i) => (
              <BlurFade key={f.initials} delay={i * 140} className={i === 1 ? 'lg:mt-12' : ''}>
                <article className="ember-card ember-card-hover p-8 md:p-10 h-full">
                  <div className="flex items-center gap-5 mb-6">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ background: 'var(--chip)', boxShadow: 'inset 0 0 0 1px var(--brand-ring)' }}
                      aria-hidden="true"
                    >
                      <span className="font-display italic text-2xl" style={{ color: 'var(--grad-text)' }}>{f.initials}</span>
                    </div>
                    <div>
                      <h3 className="text-h3" style={{ color: 'var(--text)' }}>{f.name}</h3>
                      <p className="mono text-xs uppercase tracking-widest mt-1" style={{ color: 'var(--text-muted)' }}>{f.role}</p>
                    </div>
                  </div>

                  <p className="text-body leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.note}</p>
                </article>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — How they build: acid block, the high-contrast moment */}
      <section className="pb-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurFade>
            <div className="acid-block rounded-card p-8 md:p-16">
              <BlurText
                as="h2"
                className="text-h2 max-w-3xl mb-4"
                stagger={55}
              >
                Security landed before features
              </BlurText>
              <p className="text-lead max-w-2xl mb-12" style={{ color: 'var(--acid-ink-muted)' }}>
                We built the parts you can't see first. Identity, authorization, consent and
                audit existed before any feature did.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 gap-x-10">
                {[
                  'The patient grants access; denial always wins.',
                  'The audit trail is append-only — history cannot be edited.',
                  'The invisible parts ship before the visible ones.',
                ].map((line) => (
                  <p key={line} className="text-base font-medium max-w-[28ch]" style={{ color: 'var(--acid-ink)' }}>
                    {line}
                  </p>
                ))}
              </div>
              <p className="mono text-sm mt-12 pt-6 border-t" style={{ borderColor: 'rgba(4,30,35,0.18)', color: 'var(--acid-ink-muted)' }}>
                Full security posture on <Link to="/security" className="underline">wumihealth.com/security</Link>. 7 of 13 phases open — we'll tell you when the rest land.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 5 — Close: where, then what */}
      <section className="py-section bg-band grain relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <BlurText
            as="h2"
            className="text-h2 max-w-3xl mb-10"
            accentWord="next"
          >
            Pakistan first. MENA next. Patients always
          </BlurText>
          <BlurFade delay={180}>
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <Magnetic strength={9}>
                <Link to="/request-demo">
                  <Button variant="hero" size="xl" className="group">
                    Request a demo
                    <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </Magnetic>
              <Link to="/contact" className="link-slide inline-flex items-center text-base font-medium py-3" style={{ color: 'var(--text)' }}>
                Or write to us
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
export default About;
