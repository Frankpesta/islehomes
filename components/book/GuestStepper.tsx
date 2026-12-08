'use client';

import { useId } from 'react';
import { book } from '@/content/book';

/** − / + stepper for guests (1–6). The value is announced politely as it changes. */
export function GuestStepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const id = useId();
  const { min, max } = book.guests;
  const t = book.form;
  return (
    <div className="f">
      <span className="flabel" id={`${id}-l`}>
        {t.guests}
      </span>
      <div className="step" role="group" aria-labelledby={`${id}-l`}>
        <button type="button" aria-label={t.fewer} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
          −
        </button>
        <output aria-live="polite" data-testid="guests">
          {value}
        </output>
        <button type="button" aria-label={t.more} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
          +
        </button>
      </div>
      <div className="err" />
    </div>
  );
}
