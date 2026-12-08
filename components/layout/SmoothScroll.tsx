'use client';

import Lenis from 'lenis';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { gsap, MQ, ScrollTrigger } from '@/lib/gsap';

type SmoothScrollApi = {
  /** Pause smooth scrolling and lock the page (lightbox, mobile menu). Calls are counted. */
  stop: () => void;
  start: () => void;
  /** Jump to a y position (immediate) or scroll smoothly. */
  scrollTo: (y: number, opts?: { immediate?: boolean }) => void;
};

const Ctx = createContext<SmoothScrollApi | null>(null);

export function useSmoothScroll(): SmoothScrollApi {
  const api = useContext(Ctx);
  if (!api) throw new Error('useSmoothScroll must be used inside <SmoothScroll>');
  return api;
}

/**
 * One Lenis instance for the whole site (lerp 0.09), driven by the GSAP ticker and synced to ScrollTrigger.
 * Under prefers-reduced-motion there is no Lenis: native scrolling only.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia(MQ.reduce);
    let tick: ((time: number) => void) | null = null;

    const create = () => {
      if (lenisRef.current || reduce.matches) return;
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenisRef.current = lenis;
      if (locks.current > 0) lenis.stop();
    };
    const destroy = () => {
      if (tick) gsap.ticker.remove(tick);
      tick = null;
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
    const onChange = () => (reduce.matches ? destroy() : create());

    create();
    reduce.addEventListener('change', onChange);

    // Trigger positions depend on fonts and media; recompute once they are in.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    if (document.readyState === 'complete') refresh();
    else window.addEventListener('load', refresh, { once: true });

    return () => {
      reduce.removeEventListener('change', onChange);
      window.removeEventListener('load', refresh);
      destroy();
    };
  }, []);

  const stop = useCallback(() => {
    locks.current += 1;
    lenisRef.current?.stop();
    document.documentElement.style.overflow = 'hidden';
  }, []);

  const start = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) {
      lenisRef.current?.start();
      document.documentElement.style.overflow = '';
    }
  }, []);

  const scrollTo = useCallback((y: number, opts?: { immediate?: boolean }) => {
    const immediate = opts?.immediate ?? true;
    if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate, force: true });
    else window.scrollTo({ top: y, behavior: immediate ? 'instant' : 'smooth' });
  }, []);

  const api = useMemo(() => ({ stop, start, scrollTo }), [stop, start, scrollTo]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
