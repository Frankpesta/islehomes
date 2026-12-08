import { lagosYymmdd } from './dates';

// Crockford base32: no I, L, O or U, so references read cleanly over the phone.
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

/** Reference ID: IH-YYMMDD-XXXX (Lagos date + 4 random base32 characters). */
export function makeRef(now: Date = new Date()): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (b) => ALPHABET[b % 32]).join('');
  return `IH-${lagosYymmdd(now)}-${suffix}`;
}
