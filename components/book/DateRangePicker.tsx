'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useId, useRef, useState, type RefObject } from 'react';
import { book } from '@/content/book';
import { formatDate, nights, todayInLagos } from '@/lib/dates';

const loadPanel = () => import('./CalendarPanel');
const CalendarPanel = dynamic(loadPanel, {
  ssr: false,
  loading: () => <div className="cal-loading" aria-busy="true" />,
});

type Props = {
  checkIn: string;
  checkOut: string;
  onChange: (next: { checkIn: string; checkOut: string }) => void;
  checkInError?: string;
  checkOutError?: string;
};

/**
 * Check-in → check-out range calendar (react-day-picker). Anchored under the fields on wide screens,
 * a bottom sheet on phones. Past days (Africa/Lagos) are disabled; the range is 1–90 nights;
 * two months show from 720 px. Esc and outside clicks close it and focus returns to the field.
 * The calendar code loads when the picker is first hovered, focused or opened.
 */
export function DateRangePicker({ checkIn, checkOut, onChange, checkInError, checkOutError }: Props) {
  const id = useId();
  const popId = `${id}-cal`;
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const [today, setToday] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const inBtn = useRef<HTMLButtonElement>(null);
  const outBtn = useRef<HTMLButtonElement>(null);
  const t = book.form;

  useEffect(() => {
    setToday(todayInLagos());
    const mq = window.matchMedia('(min-width: 720px)');
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => opener.current?.focus());
  }, []);

  // Esc, outside click, and focus leaving the picker.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) close(false);
    };
    const onFocus = (e: FocusEvent) => {
      if (root.current && e.target instanceof Node && !root.current.contains(e.target)) close(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('focusin', onFocus);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('focusin', onFocus);
    };
  }, [open, close]);

  const n = nights(checkIn, checkOut);
  const status = !checkIn
    ? 'Choose your check-in date'
    : !checkOut
      ? 'Now choose your check-out date'
      : `${n} night${n === 1 ? '' : 's'} · ${formatDate(checkIn)} – ${formatDate(checkOut)}`;

  const handleSelect = (next: { checkIn: string; checkOut: string }) => {
    onChange(next);
    if (next.checkIn && next.checkOut) {
      opener.current = outBtn.current;
      close();
    }
  };

  const trigger = (
    which: 'in' | 'out',
    label: string,
    value: string,
    error: string | undefined,
    ref: RefObject<HTMLButtonElement | null>,
  ) => {
    const labelId = `${id}-${which}-label`;
    const valueId = `${id}-${which}-value`;
    const errId = `${id}-${which}-err`;
    return (
      <div className="f">
        <span className="flabel" id={labelId}>
          {label}
        </span>
        <button
          ref={ref}
          type="button"
          className="date-trigger"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? popId : undefined}
          aria-labelledby={`${labelId} ${valueId}`}
          aria-describedby={error ? errId : undefined}
          data-invalid={error ? true : undefined}
          data-testid={`date-${which}`}
          onPointerEnter={() => void loadPanel()}
          onFocus={() => void loadPanel()}
          onClick={() => {
            opener.current = ref.current;
            setOpen((o) => !o);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
          </svg>
          <span id={valueId} className={value ? undefined : 'placeholder'}>
            {value ? formatDate(value) : 'Add date'}
          </span>
        </button>
        <div className="err" id={errId} role={error ? 'alert' : undefined}>
          {error}
        </div>
      </div>
    );
  };

  return (
    <div className="date-range" ref={root}>
      <div className="row2">
        {trigger('in', t.checkIn, checkIn, checkInError, inBtn)}
        {trigger('out', t.checkOut, checkOut, checkOutError, outBtn)}
      </div>
      {open ? (
        <>
          {!wide ? <div className="cal-scrim" aria-hidden="true" onClick={() => close()} /> : null}
          <div
            ref={pop}
            id={popId}
            className={wide ? 'cal-pop' : 'cal-pop sheet'}
            role="dialog"
            aria-label="Choose check-in and check-out dates"
            data-lenis-prevent
          >
            {today ? (
              <CalendarPanel
                checkIn={checkIn}
                checkOut={checkOut}
                today={today}
                months={wide ? 2 : 1}
                status={status}
                onSelect={handleSelect}
              />
            ) : null}
            <div className="cal-actions">
              <button
                type="button"
                className="btn ghost"
                onClick={() => onChange({ checkIn: '', checkOut: '' })}
                disabled={!checkIn}
              >
                Clear dates
              </button>
              <button type="button" className="btn" onClick={() => close()}>
                Done
              </button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
