'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { markRevealed } from '@/lib/intro';
import { site } from '@/content/site';
import { BrandMark } from '@/components/ui/BrandMark';

const VISITED_KEY = 'ih-visited';

/**
 * Loading screen: the apartment's logo on the lagoon panel. The mark scales in, "Isle Homes" rises,
 * then the panel slides up (≤ 1.6 s). Swap the logo in public/brand (see docs/BRAND.md).
 * The full intro plays on the first visit of a session; later hard loads get a quick lift that
 * also hides the hydration frame. Hidden by CSS without JS and under reduced motion.
 */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      (window as Window & { __ihBooted?: boolean }).__ihBooted = true;
      const root = document.documentElement;
      if (root.dataset.intro !== 'pending') {
        // Reduced motion, or the boot failsafe already removed the cover.
        el.style.display = 'none';
        markRevealed();
        return;
      }
      const quick = root.dataset.loader === 'quick';
      try {
        sessionStorage.setItem(VISITED_KEY, '1');
      } catch {
        /* private mode */
      }

      const tl = gsap.timeline({
        onComplete: () => {
          el.style.display = 'none';
          delete root.dataset.loader;
        },
      });
      if (!quick) {
        tl.fromTo(
          '.loader-mark',
          { opacity: 0, scale: 0.6, rotate: -12 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.6, ease: 'expo.out' },
        )
          .fromTo('.w > span', { yPercent: 110, y: 0 }, { yPercent: 0, duration: 0.7, ease: 'expo.out' }, 0.15)
          .fromTo('b', { opacity: 0 }, { opacity: 0.6, duration: 0.35 }, '-=0.3')
          .to({}, { duration: 0.05 });
      }
      tl.add(markRevealed).to(el, { yPercent: -100, duration: quick ? 0.6 : 0.65, ease: 'expo.inOut' });
    },
    { scope: ref },
  );

  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <div>
        <BrandMark size={96} className="loader-mark" priority />
        <span className="w">
          <span>{site.loader.word}</span>
        </span>
        <b>{site.loader.place}</b>
      </div>
    </div>
  );
}
