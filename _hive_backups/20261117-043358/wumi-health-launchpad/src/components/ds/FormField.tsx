import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

/**
 * FormField — label · control · helper · error. Hairline ring grammar from
 * component 29: muted label in mono, error in signal-alert, inbox shadow ring
 * on focus. The control itself is whatever you render as child (Input/Textarea).
 */
export function FormField({
  label, htmlFor, required, error, helper, children, className,
}: {
  label: ReactNode; htmlFor: string; required?: boolean; error?: string; helper?: ReactNode;
  children: ReactNode; className?: string;
}) {
  const errId = error ? `${htmlFor}-error` : undefined;
  const helpId = helper ? `${htmlFor}-helper` : undefined;
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-2 block font-mono text-[10.5px] font-medium tracking-[0.08em] uppercase"
        style={{ color: 'var(--text-muted)' }}
      >
        {label}
        {required && <span aria-hidden="true" className="ml-1" style={{ color: 'var(--signal-alert)' }}>*</span>}
      </label>
      {children}
      {error ? (
        <p id={errId} role="alert" className="mt-1.5 text-sm" style={{ color: 'var(--signal-alert)' }}>{error}</p>
      ) : helper ? (
        <p id={helpId} className="mt-1.5 text-[13px]" style={{ color: 'var(--text-muted)' }}>{helper}</p>
      ) : null}
    </div>
  );
}

type ControlProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };

/** Text input matching the design-system hairline ring. */
export function DsInput({ invalid, className, style, ...props }: ControlProps) {
  return (
    <Input
      className={cn('py-3.5 text-base', className)}
      style={{ background: 'var(--surface)', borderColor: 'var(--band)', ...style }}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}

export function DsTextarea({ invalid, className, style, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <Textarea
      className={cn('text-base', className)}
      style={{ background: 'var(--surface)', borderColor: 'var(--band)', ...style }}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}

export function DsSelect({ invalid, className, style, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <select
      className={cn(
        'w-full rounded-md px-3.5 py-3.5 text-base outline-none transition-shadow',
        'focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand-core)]',
        className,
      )}
      style={{ background: 'var(--surface)', border: '1px solid var(--band)', color: 'var(--text)', ...style }}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}
