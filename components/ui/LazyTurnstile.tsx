'use client';

import dynamic from 'next/dynamic';

/** Turnstile loads after hydration, outside the page's first-load JS. */
export const LazyTurnstile = dynamic(() => import('./TurnstileField'), { ssr: false });
