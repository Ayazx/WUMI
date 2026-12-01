import { ReactNode } from 'react';

/**
 * EmptyState — ink-outline glyph on paper wash, headline, one action.
 * Component 24. The action is mandatory (empty states must tell the user
 * what to do next); if no action applies, pass a Link to help/contact.
 */
export function EmptyState({
  glyph, title, body, action,
}: { glyph: ReactNode; title: string; body: string; action: ReactNode }) {
  return (
    <div className="grid place-items-center rounded-[18px] px-8 py-14 text-center" style={{ background: 'var(--surface)', boxShadow: 'inset 0 0 0 1px var(--hairline)' }}>
      <span className="mb-4 grid h-14 w-14 place-items-center rounded-full" style={{ color: 'var(--color-brand-500)', background: 'color-mix(in srgb, var(--color-brand-500) 12%, transparent)' }}>
        {glyph}
      </span>
      <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--text)' }}>{title}</h3>
      <p className="mx-auto max-w-sm text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>{body}</p>
      {action}
    </div>
  );
}
