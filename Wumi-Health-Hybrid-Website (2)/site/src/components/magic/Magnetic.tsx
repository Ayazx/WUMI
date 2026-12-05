import { useRef, type ReactNode, type CSSProperties } from 'react';

/* Magnetic hover (rauno.me / Aceternity pattern, hand-ported): element
 * leans toward the cursor within a small radius, springs back on leave.
 * rAF-throttled, pointer-fine only, reduced-motion safe via global block. */

interface MagneticProps {
  children: ReactNode;
  strength?: number; // px pull at edge
  className?: string;
}

export function Magnetic({ children, strength = 8, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.transform = `translate(${(dx / (r.width / 2)) * strength}px, ${(dy / (r.height / 2)) * strength}px)`;
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    el.style.transition = 'transform 420ms var(--easing)';
    el.style.transform = 'translate(0px, 0px)';
    window.setTimeout(() => {
      if (el) el.style.transition = '';
    }, 430);
  };

  return (
    <div
      ref={ref}
      className={`inline-block will-change-transform ${className ?? ''}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ transition: 'transform 90ms linear' } as CSSProperties}
    >
      {children}
    </div>
  );
}
