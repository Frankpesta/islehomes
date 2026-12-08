'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, MQ, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { onReveal } from '@/lib/intro';

/**
 * One GSAP context per page. Wraps a page and animates the motion primitives inside it
 * (SplitHeading, WordReveal, Reveal, Counter, MaskReveal, Parallax).
 *
 * Section scenes (deck, ring, tunnel…) are children, so their layout effects run first and their
 * pins exist before these triggers are created. Entrance animations wait for the preloader /
 * curtain to start lifting (onReveal). Under reduced motion nothing runs and everything stays visible.
 */
export function PageMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const root = scope.current;
      if (!root || !contextSafe) return;
      const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel));

      const build = contextSafe(() => {
        const mm = gsap.matchMedia();
        mm.add(MQ.motion, () => {
          // Split headings
          $$('[data-split=""]').forEach((h) => {
            gsap.fromTo(
              h.querySelectorAll('.w > span'),
              { yPercent: 115, rotateX: -80, opacity: 0 },
              {
                yPercent: 0,
                rotateX: 0,
                opacity: 1,
                stagger: 0.05,
                duration: 1.1,
                ease: 'expo.out',
                scrollTrigger: { trigger: h, start: 'top 88%' },
              },
            );
          });

          // Word reveal
          $$('[data-words]').forEach((p) => {
            gsap.fromTo(
              p.querySelectorAll('.w2'),
              { opacity: 0.14 },
              {
                opacity: 1,
                stagger: 0.1,
                ease: 'none',
                scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true },
              },
            );
          });

          // Fade-up batches
          const ups = $$('[data-up]');
          // No 3D tilt on tall blocks (e.g. the booking form): in perspective their far edge
          // projects wider than the screen and pushes the page sideways on phones.
          gsap.set(ups, {
            opacity: 0,
            y: 50,
            rotateX: (_i: number, el: HTMLElement) => (el.offsetHeight > window.innerHeight * 0.6 ? 0 : -12),
            transformPerspective: 900,
          });
          ScrollTrigger.batch(ups, {
            start: 'top 90%',
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                rotateX: 0,
                stagger: 0.08,
                duration: 1,
                ease: 'power3.out',
                overwrite: true,
                clearProps: 'transform',
              }),
          });

          // Counters
          $$('[data-count]').forEach((el) => {
            const target = Number(el.dataset.count);
            const o = { v: 0 };
            el.textContent = '0';
            gsap.to(o, {
              v: target,
              duration: 1.6,
              ease: 'power2.out',
              scrollTrigger: { trigger: el, start: 'top 90%' },
              onUpdate: () => {
                el.textContent = String(Math.round(o.v));
              },
            });
          });

          // Mask reveal
          $$('[data-mask]').forEach((m) => {
            gsap.fromTo(
              m,
              { clipPath: 'inset(30% 8% 0% 8% round 28px)' },
              {
                clipPath: 'inset(0% 0% 0% 0% round 28px)',
                ease: 'none',
                scrollTrigger: { trigger: m, start: 'top 95%', end: 'top 25%', scrub: true },
              },
            );
          });

          // Parallax
          $$('[data-par]').forEach((wrap) => {
            const img = wrap.querySelector('img');
            if (!img) return;
            gsap.fromTo(
              img,
              { yPercent: -12 },
              {
                yPercent: 0,
                ease: 'none',
                scrollTrigger: { trigger: wrap.parentElement ?? wrap, start: 'top bottom', end: 'bottom top', scrub: true },
              },
            );
          });

          // Counters restore their real value when the media query reverts.
          return () => {
            $$('[data-count]').forEach((el) => (el.textContent = el.dataset.count ?? el.textContent));
          };
        });

        ScrollTrigger.sort();
        requestAnimationFrame(() => ScrollTrigger.refresh());
      });

      return onReveal(build);
    },
    { scope },
  );

  return (
    <div ref={scope} className="page">
      {children}
    </div>
  );
}
