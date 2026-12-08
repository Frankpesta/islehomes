'use client';

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { useLayoutEffect, useRef, useState, type MutableRefObject } from 'react';
import { turnstileSiteKey } from '@/lib/public-env';

export type TurnstileFieldProps = {
  onToken: (token: string) => void;
  error?: string;
  /** Receives the widget instance so the form can reset() it after a failed submit. */
  instanceRef?: MutableRefObject<TurnstileInstance | undefined>;
};

/** Cloudflare Turnstile widget. Hands its token to the form; the Server Action verifies it. */
export default function TurnstileField({ onToken, error, instanceRef }: TurnstileFieldProps) {
  const wrap = useRef<HTMLDivElement>(null);
  // The flexible widget is at least 300px wide, which overflows the form card on phones.
  // Below that, use the compact (150px) widget. Measured once before the widget renders.
  const [size, setSize] = useState<'flexible' | 'compact' | null>(null);
  useLayoutEffect(() => {
    const w = wrap.current?.clientWidth ?? 0;
    setSize(w >= 300 ? 'flexible' : 'compact');
  }, []);

  if (!turnstileSiteKey) {
    return (
      <p className="form-error" role="alert">
        Spam protection is not configured (NEXT_PUBLIC_TURNSTILE_SITE_KEY).
      </p>
    );
  }
  return (
    <div className="f" ref={wrap} style={{ maxWidth: '100%' }}>
      {size ? (
        <Turnstile
          ref={instanceRef}
          siteKey={turnstileSiteKey}
          options={{ theme: 'auto', size, appearance: 'interaction-only' }}
          onSuccess={onToken}
          onExpire={() => onToken('')}
          onError={() => onToken('')}
        />
      ) : null}
      {error ? (
        <div className="err" role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
}
