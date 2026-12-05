import type { ReactNode } from 'react';

/* CSS marquee (Aceternity/Magic UI pattern): duplicated track, linear loop,
 * pauses on hover. Real product phrases only — no fake logos. */

interface MarqueeProps {
  items: ReactNode[];
  duration?: number; // seconds per loop
  className?: string;
}

export function Marquee({ items, duration = 32, className }: MarqueeProps) {
  const track = [...items, ...items];
  return (
    <div
      className={`relative overflow-hidden ${className ?? ''}`}
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
      }}
      aria-hidden="true"
    >
      <div
        className="flex w-max items-center gap-0 hover:[animation-play-state:paused]"
        style={{
          animation: `marquee-scroll ${duration}s linear infinite`,
        }}
      >
        {track.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            {item}
            <span className="mx-6 inline-block h-1.5 w-1.5 rounded-full" style={{ background: 'var(--brand-ring)' }} />
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee-scroll {
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
