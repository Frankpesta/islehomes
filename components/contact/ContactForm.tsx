'use client';

import type { TurnstileInstance } from '@marsidev/react-turnstile';
import { useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { submitContact } from '@/app/actions/contact';
import { contact, contactSubjects } from '@/content/contact';
import type { ContactData, ContactInput } from '@/lib/schemas';
import { lazyZodResolver } from '@/lib/lazy-resolver';
import { track } from '@/lib/analytics';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { Field, fieldAria } from '@/components/ui/Field';
import { Select } from '@/components/ui/Select';
import { LazyTurnstile } from '@/components/ui/LazyTurnstile';
import { ArrowRight, CheckCircle } from '@/components/ui/icons';

const validation = lazyZodResolver<ContactInput, ContactData>(() => import('@/lib/schemas').then((m) => m.contactSchema));

const defaults: ContactInput = {
  name: '',
  email: '',
  phone: '',
  subject: contactSubjects[0],
  message: '',
  company: '',
  turnstileToken: '',
};

export function ContactForm() {
  const t = contact.form;
  const [sentRef, setSentRef] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const turnstile = useRef<TurnstileInstance | undefined>(undefined);
  const okRef = useRef<HTMLDivElement>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: validation.resolver,
    defaultValues: defaults,
    mode: 'onTouched',
  });

  const onSubmit = async (data: ContactData) => {
    setFormError(null);
    const res = await submitContact(data);
    if (res.ok) {
      track('contact_submit', { subject: data.subject });
      setSentRef(res.ref);
      reset(defaults);
      requestAnimationFrame(() => {
        okRef.current?.focus();
        if (!prefersReducedMotion() && okRef.current)
          gsap.from(okRef.current, { opacity: 0, y: 20, rotateX: -20, duration: 0.7, transformPerspective: 900 });
      });
      return;
    }
    turnstile.current?.reset();
    setValue('turnstileToken', '');
    if ('fieldErrors' in res) {
      for (const [key, msgs] of Object.entries(res.fieldErrors)) {
        if (msgs?.[0]) setError(key as keyof ContactInput, { message: msgs[0] });
      }
    } else setFormError(res.error);
  };

  if (sentRef) {
    return (
      <div className="form-card">
        <div className="ok" ref={okRef} tabIndex={-1} aria-live="polite">
          <CheckCircle />
          <h3>{t.successTitle}</h3>
          <p className="muted">
            {t.successBody} <span className="ref">{sentRef}</span>.
          </p>
          <button type="button" className="btn ghost" style={{ marginTop: 20 }} onClick={() => setSentRef(null)}>
            {t.again}
          </button>
        </div>
      </div>
    );
  }

  const err = (k: keyof ContactInput) => errors[k]?.message;

  return (
    <form
        className="form-card"
        noValidate
        onFocusCapture={validation.warm}
        onSubmit={handleSubmit(onSubmit)} aria-label={t.title} data-up="">
      <div className="fields">
        <h3>{t.title}</h3>
        <div className="row2">
          <Field id="c-name" label={t.name} error={err('name')}>
            <input {...fieldAria('c-name', err('name'))} autoComplete="name" required {...register('name')} />
          </Field>
          <Field id="c-email" label={t.email} error={err('email')}>
            <input
              {...fieldAria('c-email', err('email'))}
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              {...register('email')}
            />
          </Field>
        </div>
        <div className="row2">
          <Field id="c-phone" label={t.phone} error={err('phone')}>
            <input {...fieldAria('c-phone', err('phone'))} type="tel" autoComplete="tel" {...register('phone')} />
          </Field>
          <Field id="c-subject" label={t.subject} error={err('subject')}>
            <Controller
              control={control}
              name="subject"
              render={({ field }) => (
                <Select
                  {...fieldAria('c-subject', err('subject'))}
                  ref={field.ref}
                  name={field.name}
                  value={field.value}
                  options={contactSubjects}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                />
              )}
            />
          </Field>
        </div>
        <Field id="c-msg" label={t.message} error={err('message')}>
          <textarea
            {...fieldAria('c-msg', err('message'))}
            maxLength={1200}
            required
            placeholder={t.messagePlaceholder}
            {...register('message')}
          />
        </Field>
        <div className="hp" aria-hidden="true">
          <label htmlFor="c-company">Company</label>
          <input id="c-company" tabIndex={-1} autoComplete="off" {...register('company')} />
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
