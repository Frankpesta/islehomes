'use client';

import type { TurnstileInstance } from '@marsidev/react-turnstile';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { submitBooking } from '@/app/actions/booking';
import { book } from '@/content/book';
import type { BookingData, BookingInput } from '@/lib/schemas';
import { lazyZodResolver } from '@/lib/lazy-resolver';
import { formatDate, isIsoDate, nights, todayInLagos } from '@/lib/dates';
import { track } from '@/lib/analytics';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { useSmoothScroll } from '@/components/layout/SmoothScroll';
import { Field, fieldAria } from '@/components/ui/Field';
import { LazyTurnstile } from '@/components/ui/LazyTurnstile';
import { ArrowRight, CheckCircle } from '@/components/ui/icons';
import { DateRangePicker } from './DateRangePicker';
import { GuestStepper } from './GuestStepper';
import { BookingSummary } from './BookingSummary';

const validation = lazyZodResolver<BookingInput, BookingData>(() => import('@/lib/schemas').then((m) => m.bookingSchema));

const defaults: BookingInput = {
  checkIn: '',
  checkOut: '',
  guests: book.guests.default,
  purpose: 'Leisure',
  airportPickup: false,
  flightDetails: '',
  name: '',
  email: '',
  phone: '',
  notes: '',
  company: '',
  turnstileToken: '',
};

type Sent = { ref: string; checkIn: string; checkOut: string; guests: number; pickup: boolean };

/** Booking request form + sticky summary. Reads ?checkin=&checkout=&guests= to prefill. */
export function BookingForm() {
  const t = book.form;
  const [sent, setSent] = useState<Sent | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const turnstile = useRef<TurnstileInstance | undefined>(undefined);
  const okRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    reset,
    watch,
    trigger,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<BookingInput, unknown, BookingData>({
    resolver: validation.resolver,
    defaultValues: defaults,
    mode: 'onTouched',
  });

  const checkIn = watch('checkIn');
  const checkOut = watch('checkOut');
  const guests = Number(watch('guests'));
  const pickup = Boolean(watch('airportPickup'));

  // Prefill from the URL so other CTAs can deep-link into the form.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const ci = p.get('checkin') ?? '';
    const co = p.get('checkout') ?? '';
    const g = Number(p.get('guests'));
    if (isIsoDate(ci) && ci >= todayInLagos()) setValue('checkIn', ci);
    if (isIsoDate(co) && isIsoDate(ci) && co > ci) setValue('checkOut', co);
    if (Number.isInteger(g) && g >= book.guests.min && g <= book.guests.max) setValue('guests', g);
  }, [setValue]);

  const onSubmit = async (data: BookingData) => {
    setFormError(null);
    const res = await submitBooking(data);
    if (res.ok) {
      track('book_submit', { nights: nights(data.checkIn, data.checkOut), guests: data.guests, pickup: data.airportPickup });
      setSent({
        ref: res.ref,
        checkIn: data.checkIn,
        checkOut: data.checkOut,
        guests: data.guests,
        pickup: data.airportPickup,
      });
      scrollTo(0, { immediate: false });
      requestAnimationFrame(() => {
        okRef.current?.focus({ preventScroll: true });
        if (!prefersReducedMotion() && okRef.current)
          gsap.from(okRef.current, { opacity: 0, y: 20, rotateX: -20, duration: 0.7, transformPerspective: 900 });
      });
      return;
    }
    turnstile.current?.reset();
    setValue('turnstileToken', '');
    if ('fieldErrors' in res) {
      for (const [key, msgs] of Object.entries(res.fieldErrors)) {
        if (msgs?.[0]) setError(key as keyof BookingInput, { message: msgs[0] });
      }
    } else setFormError(res.error);
  };

  const startOver = () => {
    reset(defaults);
    setSent(null);
  };

  const err = (k: keyof BookingInput) => errors[k]?.message;

  let body;
  if (sent) {
    const n = nights(sent.checkIn, sent.checkOut);
    body = (
      <div className="form-card">
        <div className="ok" ref={okRef} tabIndex={-1} aria-live="polite">
          <CheckCircle />
          <h3>{book.success.title}</h3>
          <p className="muted">
            {n} night{n === 1 ? '' : 's'} from {formatDate(sent.checkIn)} for {sent.guests} guest{sent.guests === 1 ? '' : 's'}.{' '}
            {book.success.confirm}
          </p>
          <p className="muted" style={{ marginTop: 10 }}>
            {book.success.refLabel}: <span className="ref" data-testid="booking-ref">{sent.ref}</span>
          </p>
          <button type="button" className="btn ghost" style={{ marginTop: 20 }} onClick={startOver}>
            {book.success.again}
          </button>
        </div>
      </div>
    );
  } else {
    body = (
      <form
        className="form-card"
        noValidate
        onFocusCapture={validation.warm}
        onSubmit={handleSubmit(onSubmit)} aria-label="Booking request" data-up="">
        <div className="fields">
          <h3>{t.stayTitle}</h3>
          <DateRangePicker
            checkIn={checkIn}
            checkOut={checkOut}
            checkInError={err('checkIn')}
            checkOutError={err('checkOut')}
            onChange={(next) => {
              setValue('checkIn', next.checkIn, { shouldDirty: true });
              setValue('checkOut', next.checkOut, { shouldDirty: true });
              if (isSubmitted) void trigger(['checkIn', 'checkOut']);
              else clearErrors(['checkIn', 'checkOut']);
            }}
          />
          <div className="row2">
            <GuestStepper value={guests} onChange={(n) => setValue('guests', n, { shouldDirty: true })} />
            <div className="f">
              <span className="flabel" id="purpose-l">
                {t.purpose}
              </span>
              <div className="seg" role="radiogroup" aria-labelledby="purpose-l">
                {t.purposes.map((p) => (
                  <label key={p}>
                    <input type="radio" value={p} {...register('purpose')} />
                    <span>{p}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <label className="toggle">
            <input type="checkbox" {...register('airportPickup')} />
            <span>
              <b>{t.pickupTitle}</b>
              <br />
              <span className="muted">{t.pickupNote}</span>
            </span>
          </label>
          {pickup ? (
            <Field id="b-flight" label={t.flight} error={err('flightDetails')}>
              <input
                {...fieldAria('b-flight', err('flightDetails'))}
                placeholder={t.flightPlaceholder}
                maxLength={120}
                {...register('flightDetails')}
              />
            </Field>
          ) : null}

          <h3 style={{ marginTop: 12 }}>{t.detailsTitle}</h3>
          <div className="row2">
            <Field id="b-name" label={t.name} error={err('name')}>
              <input {...fieldAria('b-name', err('name'))} autoComplete="name" required {...register('name')} />
            </Field>
            <Field id="b-email" label={t.email} error={err('email')}>
              <input
                {...fieldAria('b-email', err('email'))}
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                {...register('email')}
              />
            </Field>
          </div>
          <Field id="b-phone" label={t.phone} error={err('phone')} hint={t.phoneHint}>
            <input
              {...fieldAria('b-phone', err('phone'), t.phoneHint)}
              type="tel"
              autoComplete="tel"
              placeholder="+234"
              required
              {...register('phone')}
            />
          </Field>
          <Field id="b-notes" label={t.notes} error={err('notes')}>
            <textarea
              {...fieldAria('b-notes', err('notes'))}
              maxLength={800}
              placeholder={t.notesPlaceholder}
              {...register('notes')}
            />
          </Field>
          <div className="hp" aria-hidden="true">
            <label htmlFor="b-company">Company</label>
            <input id="b-company" tabIndex={-1} autoComplete="off" {...register('company')} />
          </div>
          <LazyTurnstile
            instanceRef={turnstile}
            error={err('turnstileToken')}
            onToken={(token) => setValue('turnstileToken', token, { shouldValidate: Boolean(token) })}
          />
          {formError ? (
            <p className="form-error" role="alert">
              {formError}
            </p>
          ) : null}
          <button className="btn" type="submit" style={{ justifySelf: 'start' }} disabled={isSubmitting}>
            {isSubmitting ? t.sending : t.submit} <ArrowRight />
          </button>
        </div>
      </form>
    );
  }

  const shown = sent ?? { checkIn, checkOut, guests, pickup };
  return (
    <div className="wrap bgrid">
      {body}
      <BookingSummary
        checkIn={shown.checkIn}
        checkOut={shown.checkOut}
        guests={shown.guests}
        pickup={shown.pickup}
      />
    </div>
  );
}
