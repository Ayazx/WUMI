import { useRef, type ReactNode } from 'react';

/* 3D tilt (Aceternity/rauno pattern, hand-ported): frame leans toward the
 * pointer ±3°, springs back on leave. Pointer-fine only. */

interface TiltProps {
  children: ReactNode;
  max?: number; // deg
  className?: string;
}

export function Tilt({ children, max = 3, className }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(1200px) rotateY(${px * max * 2}deg) rotateX(${-py * max * 2}deg)`;
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    el.style.transition = 'transform 500ms var(--easing)';
    el.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
    window.setTimeout(() => {
      if (el) el.style.transition = '';
    }, 510);
  };

  return (
    <div
      ref={ref}
      className={`will-change-transform ${className ?? ''}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ transition: 'transform 120ms linear', transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
}
