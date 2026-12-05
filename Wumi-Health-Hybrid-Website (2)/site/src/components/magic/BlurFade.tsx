import { useEffect, useRef, useState, type ReactNode } from 'react';

/* Magic UI BlurFade pattern, hand-ported: IntersectionObserver reveal,
 * once, outExpo cadence (Founder-OS --dur-enter). The global
 * prefers-reduced-motion block collapses the transition to instant. */

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number; // ms
  y?: number; // px offset
}

export function BlurFade({ children, className, delay = 0, y = 26 }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        filter: visible ? 'blur(0px)' : 'blur(14px)',
        transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
        transition: `opacity 700ms var(--easing) ${delay}ms, filter 700ms var(--easing) ${delay}ms, transform 700ms var(--easing) ${delay}ms`,
        willChange: 'opacity, filter, transform',
      }}
    >
      {children}
    </div>
  );
}
