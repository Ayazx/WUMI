import { cn } from '@/lib/utils';

/**
 * DescriptionList — mono keys, ruled rows, hairline between. Fact sheet
 * grammar. Component 36.
 */
export function DescriptionList({ className, children }: { className?: string; children?: React.ReactNode }) {
  return <dl className={cn('border-t', className)} style={{ borderColor: 'var(--hairline)' }}>{children}</dl>;
}

export function DescriptionRow({
  label, children, verified, className,
}: { label: React.ReactNode; children?: React.ReactNode; verified?: boolean; className?: string }) {
  return (
    <div className={cn('grid grid-cols-[150px_minmax(0,1fr)] gap-5 border-b py-4', className)} style={{ borderColor: 'var(--hairline)' }}>
      <dt className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] leading-5" style={{ color: 'var(--text-muted)' }}>{label}</dt>
      <dd className="text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
        {children}
        {verified && (
          <span className="ml-2 inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.07em]" style={{ color: 'var(--color-brand-500)' }}>
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L20 6.5" /></svg>
            verified
          </span>
        )}
      </dd>
    </div>
  );
}
