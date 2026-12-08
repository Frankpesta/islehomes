'use client';

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import type { MutableRefObject } from 'react';
import { turnstileSiteKey } from '@/lib/public-env';

export type TurnstileFieldProps = {
  onToken: (token: string) => void;
  error?: string;
  /** Receives the widget instance so the form can reset() it after a failed submit. */
  instanceRef?: MutableRefObject<TurnstileInstance | undefined>;
};

/** Cloudflare Turnstile widget. Hands its token to the form; the Server Action verifies it. */
export default function TurnstileField({ onToken, error, instanceRef }: TurnstileFieldProps) {
  if (!turnstileSiteKey) {
    return (
      <p className="form-error" role="alert">
        Spam protection is not configured (NEXT_PUBLIC_TURNSTILE_SITE_KEY).
      </p>
    );
  }
  return (
    <div className="f">
      <Turnstile
        ref={instanceRef}
        siteKey={turnstileSiteKey}
        options={{ theme: 'auto', size: 'flexible', appearance: 'interaction-only' }}
        onSuccess={onToken}
        onExpire={() => onToken('')}
        onError={() => onToken('')}
      />
      {error ? (
        <div className="err" role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
}
