/**
 * The only place GSAP plugins are registered. Import gsap / ScrollTrigger / useGSAP from here.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger, useGSAP };

/**
 * Search engines and link-preview bots get the static page (same content, no animation), so
 * screenshots and rendered snapshots never catch text mid-fade. Lighthouse is not matched on purpose.
 */
export const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegrambot|linkedinbot|embedly|bingpreview|google-inspectiontool/i;
const isBot = typeof navigator !== 'undefined' && BOT_UA.test(navigator.userAgent);

/** Media queries for gsap.matchMedia(). "motion" is false under prefers-reduced-motion and for crawlers. */
export const MQ = {
  // '(max-width: 0px)' never matches and stays safe inside 'A and B' combinations.
  motion: isBot ? '(max-width: 0px)' : '(prefers-reduced-motion: no-preference)',
  reduce: isBot ? '(min-width: 0px)' : '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 821px)',
  mobile: '(max-width: 820px)',
} as const;

/** Lighter variants for low-end devices or data saver: shorter pins, fewer tunnel images, no hover video. */
export function isLiteDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const cores = navigator.hardwareConcurrency;
  return Boolean(conn?.saveData) || (typeof cores === 'number' && cores > 0 && cores <= 4);
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(MQ.reduce).matches;
}
