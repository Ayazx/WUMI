import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Info, AlertTriangle, CircleAlert, X } from 'lucide-react';

type Tone = 'info' | 'warn' | 'error';

const TONE = {
  info: { color: 'var(--signal-info)', Icon: Info },
  warn: { color: 'var(--text)', Icon: AlertTriangle },
  error: { color: 'var(--signal-alert)', Icon: CircleAlert },
} as const;

/**
 * AlertBanner — tone ridge (3px left) + glyph; body stays paper/ink so the
 * message, not the paint, does the talking. Component 34. Dismissible when
 * `onDismiss` passed.
 */
export function AlertBanner({
  tone = 'info', title, children, onDismiss, className, id,
}: {
  tone?: Tone; title: ReactNode; children?: ReactNode; onDismiss?: () => void; className?: string; id?: string;
}) {
  const { color, Icon } = TONE[tone];
  return (
    <div
      id={id}
      role={tone === 'info' ? 'status' : 'alert'}
      className={cn('relative grid grid-cols-[34px_minmax(0,1fr)] items-center gap-4 overflow-hidden rounded-xl bg-card py-4 pl-4 pr-12 shadow-[var(--lift-sm)]', className)}
      style={{ boxShadow: 'var(--lift-sm)' }}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] rounded-full" style={{ background: color }} />
      <span
        aria-hidden="true"
        className="grid h-[34px] w-[34px] place-items-center rounded-[10px]"
        style={{ background: `color-mix(in srgb, ${color} 14%, transparent)`, color }}
      >
        <Icon className="h-4 w-4" strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{title}</p>
        {children && <p className="mt-0.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{children}</p>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg transition-colors hover:bg-[color:var(--surface2)]"
          style={{ color: 'var(--text-muted)' }}
        >
          <X className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
