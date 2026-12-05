import type { ReactNode } from 'react';

/* Magic UI BorderBeam pattern, hand-ported: a conic-gradient light beam
 * chasing the card rim. Animation defined in index.css (@property --beam-angle).
 * Reduced-motion: the global block freezes it into a static rim highlight. */

interface BorderBeamProps {
  children?: ReactNode;
  size?: number; // beam length in px
  duration?: number; // s per revolution
}

export function BorderBeam({ size = 120, duration = 7 }: BorderBeamProps) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
      style={{ zIndex: 1 }}
    >
      <div
        className="border-beam__runner"
        style={{
          width: `${size}px`,
          animationDuration: `${duration}s`,
        }}
      />
    </div>
  );
}
