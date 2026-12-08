import type { ReactNode } from 'react';

/** ARIA wiring for an input: errors and hints are linked through aria-describedby. */
export function fieldAria(id: string, error?: string, hint?: string) {
  const describedBy = [error ? `${id}-err` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ');
  return {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
  } as const;
}

/** Label + control + inline error (+ optional hint). Pass the control as children, spread with fieldAria(). */
export function Field({
  id,
  label,
  error,
  hint,
  children,
  className,
  hidden,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
  hidden?: boolean;
}) {
  return (
    <div className={className ? `f ${className}` : 'f'} hidden={hidden}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint ? (
        <div className="hint" id={`${id}-hint`}>
          {hint}
        </div>
      ) : null}
      <div className="err" id={`${id}-err`} role={error ? 'alert' : undefined}>
        {error}
      </div>
    </div>
  );
}
