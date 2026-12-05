import { useEffect, useRef, useState } from 'react';

/* Magic UI NumberTicker pattern, hand-ported. Motion spec rule:
 * number animation only for a genuinely first-time state — runs once,
 * when the stat scrolls into view. Ease-out only, no bounce. */

interface NumberTickerProps {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  duration?: number; // ms
}

export function NumberTicker({ value, suffix = '', prefix = '', className, duration = 1400 }: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf: number;
    let started = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        io.disconnect();

        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - t0) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 4); // outQuart
          setDisplay(Math.round(value * ease));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={`mono ${className ?? ''}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
