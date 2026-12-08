'use client';

import { useRef } from 'react';
import { home } from '@/content/home';
import { gsap, MQ, useGSAP } from '@/lib/gsap';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { TransitionLink } from '@/components/layout/PageTransition';
import { ArrowRight } from '@/components/ui/icons';

/** Closing CTA band. Concentric rings scale with scroll (.4 → 1.4 / 1.7). */
export function BookCta() {
  const ref = useRef<HTMLElement>(null);
  const { cta } = home;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.utils.toArray<HTMLElement>('.orb').forEach((orb, i) => {
          gsap.fromTo(
            orb,
            { scale: 0.4 },
            {
              scale: 1.4 + i * 0.3,
              ease: 'none',
              scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <section className="band dark cta" ref={ref}>
      <div className="orb" aria-hidden="true" />
      <div className="orb sm" aria-hidden="true" />
      <div className="wrap" style={{ position: 'relative' }}>
        <span className="label">{cta.label}</span>
        <SplitHeading text={cta.title} />
        <TransitionLink className="btn" href={cta.button.href} event="cta_book_click" eventLabel="home-cta">
          {cta.button.label} <ArrowRight />
        </TransitionLink>
      </div>
    </section>
  );
}
