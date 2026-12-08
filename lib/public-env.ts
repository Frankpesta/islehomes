/** Public (browser-safe) configuration. Never put secrets here. */
const isProd = process.env.NODE_ENV === 'production';

/** Cloudflare's always-pass test site key is used only outside production when no key is set. */
export const turnstileSiteKey =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || (isProd ? '' : '1x00000000000000000000AA');

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

export const mapsEmbedKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY || '';

export const gaId = process.env.NEXT_PUBLIC_GA_ID || '';
