import 'server-only';
import type { ReactElement } from 'react';
import { Resend } from 'resend';
import { render } from '@react-email/components';

const isProd = process.env.NODE_ENV === 'production';
let client: Resend | null = null;

function resend(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  client ??= new Resend(key);
  return client;
}

export function fromAddress(): string {
  return process.env.RESEND_FROM_EMAIL || 'Isle Homes Website <onboarding@resend.dev>';
}

type SendArgs = {
  to: string | undefined;
  subject: string;
  react: ReactElement;
  replyTo?: string;
  /** Resend idempotency key: a double submit never sends twice. */
  idempotencyKey: string;
  /** For logs only. */
  kind: string;
  ref: string;
};

export type SendResult = { ok: true; id: string | null } | { ok: false };

/**
 * Sends one email with HTML + plain text. Logs the result, reference and Resend ID — never bodies or phone numbers.
 * Outside production, a missing API key or recipient skips sending (logged) so the forms can be tested locally.
 */
export async function sendEmail({ to, subject, react, replyTo, idempotencyKey, kind, ref }: SendArgs): Promise<SendResult> {
  const api = resend();
  if (!api || !to) {
    if (isProd) {
      console.error(`[email] ${kind} not sent: ${!api ? 'RESEND_API_KEY' : 'recipient'} missing`, { ref });
      return { ok: false };
    }
    console.warn(`[email] ${kind} skipped in development (${!api ? 'no RESEND_API_KEY' : 'no recipient'})`, { ref });
    return { ok: true, id: null };
  }
  try {
    const [html, text] = await Promise.all([render(react), render(react, { plainText: true })]);
    const { data, error } = await api.emails.send(
      { from: fromAddress(), to, subject, html, text, replyTo },
      { idempotencyKey },
    );
    if (error) {
      console.error(`[email] ${kind} failed`, { ref, name: error.name, message: error.message });
      return { ok: false };
    }
    console.info(`[email] ${kind} sent`, { ref, id: data?.id });
    return { ok: true, id: data?.id ?? null };
  } catch (err) {
    console.error(`[email] ${kind} threw`, { ref, err: err instanceof Error ? err.message : String(err) });
    return { ok: false };
  }
}
