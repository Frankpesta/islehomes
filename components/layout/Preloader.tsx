'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { markRevealed } from '@/lib/intro';
import Image from 'next/image';
import { site } from '@/content/site';

const VISITED_KEY = 'ih-visited';

/**
 * Loading screen: the full logo (reverse colours) on the lagoon panel. It wipes up into view while
 * settling from a slight zoom, holds briefly, then the panel slides up (≤ 1.6 s). See docs/BRAND.md.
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
          { opacity: 0, scale: 1.08, clipPath: 'inset(100% 0% 0% 0%)' },
          { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.out' },
        ).to({}, { duration: 0.25 });
      }
      tl.add(markRevealed).to(el, { yPercent: -100, duration: quick ? 0.6 : 0.65, ease: 'expo.inOut' });
    },
    { scope: ref },
  );

  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <Image
        src={site.brand.loaderLogo}
        width={site.brand.loaderLogoWidth}
        height={site.brand.loaderLogoHeight}
        alt=""
        className="loader-mark"
        sizes="(max-width: 600px) 64vw, 320px"
        priority
      />
    </div>
  );
}
