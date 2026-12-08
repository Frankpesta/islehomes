import 'server-only';

/**
 * Cloudflare's documented test keys. They are used only outside production when no keys are set,
 * so the forms work in local development. Production without keys fails closed.
 */
export const TURNSTILE_TEST_SITE_KEY = '1x00000000000000000000AA';
const TURNSTILE_TEST_SECRET = '1x0000000000000000000000000000000AA';

function secret(): string | null {
  const key = process.env.TURNSTILE_SECRET_KEY;
  if (key) return key;
  return process.env.NODE_ENV === 'production' ? null : TURNSTILE_TEST_SECRET;
}

export async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const key = secret();
  if (!key) {
    console.error('[turnstile] TURNSTILE_SECRET_KEY is not set');
    return false;
  }
  const body = new URLSearchParams({ secret: key, response: token });
  if (ip) body.set('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
      cache: 'no-store',
    });
    const data = (await res.json()) as { success?: boolean; 'error-codes'?: string[] };
    if (!data.success) console.error('[turnstile] rejected', data['error-codes']);
    return Boolean(data.success);
  } catch (err) {
    console.error('[turnstile] verification request failed', err);
    return false;
  }
}
