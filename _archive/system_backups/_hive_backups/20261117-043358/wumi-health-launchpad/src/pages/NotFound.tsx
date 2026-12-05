import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/magic/BlurFade";

const NotFound = () => {
  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-grid" style={{ background: 'var(--canvas)' }}>
      <BlurFade className="relative text-center px-4 py-16">
        <p
          aria-hidden="true"
          className="select-none leading-none mb-6"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 'clamp(5rem, 24vw, 12rem)',
            fontWeight: 500,
            letterSpacing: '-0.04em',
            color: 'var(--text)',
            opacity: 0.92,
          }}
        >
          404
        </p>
        <h1 className="text-h2 mb-3" style={{ color: 'var(--text)' }}>
          This page isn&rsquo;t in the <span className="hot-word">record</span>.
        </h1>
        <p
          className="text-sm tracking-wider mb-10"
          style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--text-muted)' }}
        >
          [ERR_RECORD_NOT_FOUND] — try the home page.
        </p>
        <Link
          to="/"
          className="link-slide icon-nudge inline-flex items-center gap-2 text-base font-semibold px-2 py-3"
          style={{ color: 'var(--color-brand-core)' }}
        >
          Back to the record
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </BlurFade>
    </div>
  );
};

export default NotFound;
