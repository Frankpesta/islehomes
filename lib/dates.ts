/**
 * Date helpers. Dates are plain `YYYY-MM-DD` strings in the Africa/Lagos timezone.
 * Never use toISOString() for "today": it is UTC and is wrong for an hour every night in Lagos.
 */
export const TIMEZONE = 'Africa/Lagos';

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Today in Lagos as YYYY-MM-DD. */
export function todayInLagos(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

export function isIsoDate(value: string): boolean {
  const m = ISO_DATE.exec(value);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

function toUtc(value: string): number {
  const [y, m, d] = value.split('-').map(Number) as [number, number, number];
  return Date.UTC(y, m - 1, d);
}

/** Whole nights between two YYYY-MM-DD dates (0 when either is missing or invalid). */
export function nights(checkIn: string, checkOut: string): number {
  if (!isIsoDate(checkIn) || !isIsoDate(checkOut)) return 0;
  return Math.round((toUtc(checkOut) - toUtc(checkIn)) / 86_400_000);
}

/** Adds days to a YYYY-MM-DD date. */
export function addDays(value: string, days: number): string {
  const dt = new Date(toUtc(value) + days * 86_400_000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`;
}

/** "7 Dec 2026". Returns an em dash for empty values. */
export function formatDate(value: string | undefined | null): string {
  if (!value || !isIsoDate(value)) return '—';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(toUtc(value)));
}

/** Current timestamp in Lagos time, for emails: "7 Dec 2026, 14:05 WAT". */
export function lagosTimestamp(now: Date = new Date()): string {
  return (
    new Intl.DateTimeFormat('en-GB', {
      timeZone: TIMEZONE,
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now) + ' WAT'
  );
}

/** YYMMDD in Lagos, for reference IDs. */
export function lagosYymmdd(now: Date = new Date()): string {
  return todayInLagos(now).slice(2).replaceAll('-', '');
}

/** Current year in Lagos. */
export function lagosYear(now: Date = new Date()): number {
  return Number(todayInLagos(now).slice(0, 4));
}
