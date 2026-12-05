import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import NumberFlow from '@number-flow/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { BlurText } from '@/components/magic/BlurText';
import { BlurFade } from '@/components/magic/BlurFade';
import { Magnetic } from '@/components/magic/Magnetic';

const model = [
  {
    title: 'The patient grants access',
    body: 'Role defaults plus per-patient grants decide who sees a record. A clinician sees what their role allows — no more, and only while the patient keeps the grant open.',
    meta: 'Row-level security + per-patient grants',
  },
  {
    title: 'Denial always wins',
    body: 'A patient denial overrides any role default. There is no override path, no admin back door — the refusal is enforced where the data lives.',
    meta: 'Enforced in the database itself',
  },
  {
    title: 'Every read is audited',
    body: 'An append-only audit trail covers 26 tables. When someone reads a record, that read becomes an entry that cannot be edited or removed.',
    meta: '26 tables, append-only',
  },
];

const acidStats = [
  { value: 748, suffix: '', label: 'passing database security assertions' },
  { value: 40, suffix: '', label: 'tables under row-level security' },
  { value: 26, suffix: '', label: 'tables with immutable audit' },
];

const unshipped = ['Billing', 'Messaging', 'Scheduling', 'Analytics', 'Patient app'];

const Security = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* 1 — Opening statement: left-set serif, one hot-word, no chips */}
      <section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-h1 max-w-4xl mb-8" style={{ color: 'var(--text)' }}>
            <BlurText as="span" stagger={55}>
              Consent is
            </BlurText>{' '}
            <span className="hot-word">enforced</span>{' '}
            <span>in the database, not an app setting.</span>
          </h1>
          <BlurFade delay={260}>
            <p className="text-lead max-w-2xl" style={{ color: 'var(--text-muted)' }}>
              748 passing database security assertions guard who sees a record. Here is
              how the model works — and what we have not shipped.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* 2 — The model: three editorial rows, full-width header device */}
      <section className="py-section bg-band grain relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <BlurText
            as="h2"
            className="text-h2 max-w-3xl mb-10"
            accentWord="patient"
          >
            Three rules the patient
          </BlurText>
          <div>
            {model.map((row, i) => (
              <BlurFade key={row.title} delay={i * 120}>
                <div className="edit-row group">
                  <div>
                    <h3 className="text-h3" style={{ color: 'var(--text)' }}>{row.title}</h3>
                    <p className="mono text-xs mt-2 md:hidden" style={{ color: 'var(--text-muted)' }}>{row.meta}</p>
                  </div>
                  <div className="self-center">
                    <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>{row.body}</p>
                    <p className="mono text-xs mt-3 hidden md:block" style={{ color: 'var(--grad-text)' }}>{row.meta}</p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — Acid block: the proof, one moment per page */}
      <section className="pb-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurFade>
            <div className="acid-block rounded-card p-8 md:p-16">
              <BlurText
                as="h2"
                className="text-h2 max-w-3xl mb-4"
                stagger={55}
              >
                Numbers you can test at the demo
              </BlurText>
              <p className="text-lead max-w-2xl mb-12" style={{ color: 'var(--acid-ink-muted)' }}>
                These run against the live database on every deploy. Ask us to break a
                rule in front of you — we will.
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10">
                {acidStats.map((b) => (
                  <div key={b.label} className="stat-cell pl-5 md:pl-7 border-l-2 first:border-l-0">
                    <div className="mono text-4xl md:text-6xl font-medium mb-3">
                      <NumberFlow value={b.value} />{b.suffix}
                    </div>
                    <p className="text-sm md:text-base font-medium max-w-[16ch]" style={{ color: 'var(--acid-ink-muted)' }}>{b.label}</p>
                  </div>
                ))}
                <div className="stat-cell pl-5 md:pl-7 border-l-2">
                  <div className="mono text-4xl md:text-6xl font-medium mb-3" style={{ color: 'var(--acid-ink)' }}>
                    PHI
                  </div>
                  <p className="text-sm md:text-base font-medium max-w-[16ch]" style={{ color: 'var(--acid-ink-muted)' }}>
                    encrypted at rest — free-text fields
                  </p>
                </div>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 4 — Honesty section: split header, mono list of unshipped work */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <BlurText
                as="h2"
                className="text-h2 mb-6"
                accentWord="don't"
              >
                What we don’t claim yet
              </BlurText>
              <BlurFade delay={200}>
                <p className="text-lead max-w-md" style={{ color: 'var(--text-muted)' }}>
                  Five features sit on the roadmap. Each one is named here, and each
                  one is not claimed until they ship.
                </p>
              </BlurFade>
            </div>
            <div className="lg:col-span-7">
              <BlurFade delay={120}>
                <ul>
                  {unshipped.map((item) => (
                    <li
                      key={item}
                      className="mono text-sm uppercase tracking-widest py-4 border-t last:border-b"
                      style={{ borderColor: 'var(--hairline)', color: 'var(--text-muted)' }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </BlurFade>
              <BlurFade delay={320}>
                <p className="mono text-sm mt-8" style={{ color: 'var(--grad-text)' }}>
                  not claimed until they ship.
                </p>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* 5 — Close: ask, then demo */}
      <section className="py-section bg-band grain relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <BlurText
            as="h2"
            className="text-h2 max-w-3xl mb-10"
            accentWord="anything"
          >
            Ask us anything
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
              <p className="text-base max-w-xs py-3" style={{ color: 'var(--text-muted)' }}>
                Your patient data never touches this page — there’s no form storing it here.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      <Footer />
    </div>
  );
};
export default Security;
