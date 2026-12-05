import { useEffect, useRef, useState, createElement, type ReactNode, type ElementType } from 'react';

/* BlurText (reactbits.dev pattern, hand-ported): splits text into words,
 * each word blurs+rises with a stagger when scrolled into view. Once.
 * Reduced-motion collapses to instant via the global block. */

interface BlurTextProps {
  children: string;
  className?: string;
  delay?: number; // base ms
  stagger?: number; // ms per word
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  accentWord?: string; // rendered in the signal color, italic serif
}

export function BlurText({ children, className, delay = 0, stagger = 40, as = 'span', accentWord }: BlurTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const Tag = as as ElementType;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.3, rootMargin: '0px 0px -30px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = children.split(' ');

  return createElement(
    Tag,
    { ref: ref as never, className, 'aria-label': children },
    words.map((word, i) => {
      const isAccent = accentWord && word.replace(/[.,—]/g, '') === accentWord;
      return [
        <span
          key={i}
          className={isAccent ? 'accent-word' : undefined}
          style={{
            display: 'inline-block',
            opacity: shown ? 1 : 0,
            filter: shown ? 'blur(0px)' : 'blur(10px)',
            transform: shown ? 'translateY(0)' : 'translateY(14px)',
            transition: `opacity 640ms var(--easing) ${delay + i * stagger}ms, filter 640ms var(--easing) ${delay + i * stagger}ms, transform 640ms var(--easing) ${delay + i * stagger}ms`,
            willChange: 'opacity, filter, transform',
          }}
        >
          {word}
        </span>,
        i < words.length - 1 ? ' ' : null,
      ];
    })
  );
}
