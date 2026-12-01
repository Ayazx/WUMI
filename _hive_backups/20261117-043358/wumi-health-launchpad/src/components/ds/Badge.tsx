import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type Status = 'live' | 'flight';

/**
 * Badge — two labels only: Live (solid brand-700) / In flight (hairline dashed).
 * Spec: DESIGN_SYSTEM §5; component 25.
 */
export function Badge({ status, className, ...props }: HTMLAttributes<HTMLSpanElement> & { status: Status }) {
  const live = status === 'live';
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 rounded-pill px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.09em]', className)}
      style={live
        ? { background: 'var(--color-brand-500)', color: 'var(--grad-ink)' }
        : { color: 'var(--text-muted)', boxShadow: 'inset 0 0 0 1px var(--hairline)', borderStyle: 'dashed' }}
      {...props}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: live ? 'var(--grad-ink)' : 'var(--color-brand-500)' }} />
      {live ? 'Live' : 'In flight'}
    </span>
  );
}
