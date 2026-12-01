import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Magnetic } from '@/components/magic/Magnetic';

interface HeroProps {
  variant?: 'trust' | 'urgency' | 'clinician';
}

type Variant = NonNullable<HeroProps['variant']>;

type HeroCopy = Record<
  Variant,
  {
    lines: ReactNode[];
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  }
>;

const heroContent: HeroCopy = {
  trust: {
    lines: [
      <>Every clinic, lab, and pharmacy</>,
      <>writes to one record the patient <span className="hot-word">owns</span>.</>,
    ],
    subheadline:
      'Wumi is health records infrastructure for Pakistan — consent-governed, CNIC-anchored, enforced in the database itself.',
    primaryCta: 'Request a demo',
    secondaryCta: "See what's live",
  },
  urgency: {
    lines: [
      <>Your patient's history</>,
      <>shouldn't live in a</>,
      <><span className="hot-word">shopping bag</span></>,
    ],
    subheadline:
      'Records travel by hand — or not at all. Wumi anchors every encounter, lab result and prescription to one record the patient owns.',
    primaryCta: 'Request a demo',
    secondaryCta: "See what's live",
  },
  clinician: {
    lines: [
      <>A clinic OS</>,
      <>a physician <span className="hot-word">co-founds</span>,</>,
      <>engineers ship</>,
    ],
    subheadline:
      'Co-founded by a practicing physician. Encounters, e-prescribing, test orders and structured lab results run in one consent-governed loop.',
    primaryCta: 'Request a demo',
    secondaryCta: 'Meet the Team',
  },
};

const Hero = ({ variant = 'trust' }: HeroProps) => {
  const content = heroContent[variant];

  // One pointer-tracked tide glow (rAF-throttled state, passive listener)
  const [glow, setGlow] = useState({ x: 45, y: 25 });
  const rafRef = useRef<number>();
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafRef.current!);
      rafRef.current = requestAnimationFrame(() => {
        setGlow({
          x: (e.clientX / window.innerWidth) * 100,
          y: (e.clientY / window.innerHeight) * 100,
        });
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current!);
    };
  }, []);

  // Scroll parallax — content drifts up and settles as the hero leaves
  const [scrollY, setScrollY] = useState(0);
  const scrollRaf = useRef<number>();
  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(scrollRaf.current!);
      scrollRaf.current = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(scrollRaf.current!);
    };
  }, []);
  const parallax = Math.min(scrollY, 600);

  const lineCount = content.lines.length + 1; // + subheadline

  return (
    <section className="pt-36 pb-44 relative overflow-hidden grain">
      {/* Backdrop — one tide glow tracking the pointer + acid floor glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute w-[700px] h-[700px] rounded-full"
          style={{
            left: `${glow.x}%`,
            top: `${glow.y}%`,
            transform: 'translate(-50%, -50%)',
            filter: 'blur(110px)',
            background: 'radial-gradient(circle, color-mix(in srgb, var(--signal-tide) 13%, transparent), transparent 65%)',
          }}
        />
        <div
          className="absolute w-[480px] h-[300px] bottom-[-120px] left-[-100px]"
          style={{ filter: 'blur(100px)', background: 'radial-gradient(circle, color-mix(in srgb, var(--color-brand-core) 6%, transparent), transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-5xl" style={{ transform: `translateY(${parallax * -0.08}px)`, opacity: Math.max(0, 1 - parallax / 620) }}>
          <p className="mono text-sm mb-8 flex items-center" style={{ color: 'var(--text-muted)' }}>
            <span className="status-dot mr-2.5" style={{ background: 'var(--color-brand-300)', animation: 'pulse-dot 2.4s var(--easing) infinite' }} />
            Pakistan-first · MENA next · pre-seed build
          </p>

          <h1 className="text-h1 max-w-5xl leading-[1.04] mb-8" style={{ color: 'var(--text)', fontSize: 'var(--h1-size-hero)' }}>
            {content.lines.map((line, i) => (
              <span className="reveal-line" key={i}>
                <span style={{ '--line-i': i } as React.CSSProperties}>{line}{' '}</span>
              </span>
            ))}
          </h1>

          <div className="reveal-line mb-10 max-w-xl">
            <p className="text-lead" style={{ '--line-i': lineCount - 1, color: 'var(--text-muted)' } as React.CSSProperties}>
              {content.subheadline}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-6 mb-14">
            <Magnetic strength={9}>
              <Button variant="hero" size="xl" className="group pointer-events-auto" asChild>
                <Link to="/request-demo">
                  {content.primaryCta}
                  <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </Magnetic>
            <Link
              to="/security"
              className="link-slide inline-flex items-center text-base font-medium py-3 pointer-events-auto"
              style={{ color: 'var(--text)' }}
            >
              {content.secondaryCta}
              <ArrowRight className="icon-nudge ml-2 h-4 w-4" style={{ color: 'var(--grad-text)' }} />
            </Link>
          </div>

          {/* Verified engineering posture — terminal telemetry line */}
          <div className="mono text-xs flex flex-wrap items-center gap-x-5 gap-y-2" style={{ color: 'var(--text-muted)' }}>
            <span className="flex items-center">
              <span className="status-dot mr-2.5" style={{ background: 'var(--color-brand-300)', animation: 'pulse-dot 2.4s var(--easing) infinite' }} />
              6 of 13 phases closed
            </span>
            <span aria-hidden="true" className="w-px h-3 shrink-0" style={{ background: 'var(--text-muted)', opacity: 0.35 }} />
            <span>RLS on every table</span>
            <span aria-hidden="true" className="w-px h-3 shrink-0" style={{ background: 'var(--text-muted)', opacity: 0.35 }} />
            <span>immutable audit · 26 tables</span>
            <span aria-hidden="true" className="w-px h-3 shrink-0" style={{ background: 'var(--text-muted)', opacity: 0.35 }} />
            <span>PHI encrypted at rest</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
