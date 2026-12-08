import { track as vercelTrack } from '@vercel/analytics';

export type AnalyticsEvent =
  | 'cta_book_click'
  | 'book_submit'
  | 'contact_submit'
  | 'gallery_open'
  | 'gallery_filter'
  | 'video_play';

type Params = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends an event to Vercel Analytics and GA4 (when configured). Never sends personal data. */
export function track(event: AnalyticsEvent, params: Params = {}): void {
  if (typeof window === 'undefined') return;
  try {
    vercelTrack(event, params);
  } catch {
    /* analytics must never break the page */
  }
  window.gtag?.('event', event, params);
}
