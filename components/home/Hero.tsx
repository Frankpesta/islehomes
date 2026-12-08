'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { home } from '@/content/home';
import { images, videos } from '@/content/media';
import { gsap, MQ, useGSAP } from '@/lib/gsap';
import { onReveal } from '@/lib/intro';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { TransitionLink } from '@/components/layout/PageTransition';
import { LazyVideo } from '@/components/ui/LazyVideo';
import { ArrowRight } from '@/components/ui/icons';

/**
 * Hero porthole: clip-path inset(22% 34% round 400px) → full screen (1.7 s expo.inOut) as the cover lifts,
 * headline words rise in 3D, then the copy. On scroll the media tilts back (rotateX 16), scales to .88,
 * rounds its corners (32 px via clip-path) and drops 6%, while the copy fades and rises.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { hero } = home;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ paused: true, delay: 0.15 });
        tl.fromTo(
          '.hero-port',
          { clipPath: 'inset(22% 34% 22% 34% round 400px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.7, ease: 'expo.inOut' },
          0,
        )
          .fromTo(
            'h1 .w > span',
            { yPercent: 115, rotateX: -80, opacity: 0 },
            { yPercent: 0, rotateX: 0, opacity: 1, stagger: 0.05, duration: 1.1, ease: 'expo.out' },
            0.35,
          )
          .fromTo(
            ['.hero-copy .label', '.hero-row > *'],
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: 'power3.out' },
            1.1,
          );
        const off = onReveal(() => tl.play());

        gsap.fromTo(
          '.hero-media',
          { scale: 1, rotateX: 0, yPercent: 0, clipPath: 'inset(0% 0% 0% 0% round 0px)' },
          {
            scale: 0.88,
            rotateX: 16,
            yPercent: 6,
            clipPath: 'inset(0% 0% 0% 0% round 32px)',
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
          },
        );
        gsap.fromTo(
          '.hero-copy',
          { yPercent: 0, opacity: 1 },
          {
            yPercent: -40,
            opacity: 0,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: '30% top', end: 'bottom top', scrub: true },
          },
        );
        return off;
      });
    },
    { scope: ref },
  );

  return (
    <header className="hero" ref={ref}>
      <div className="hero-media">
        <div className="hero-port">
          <Image
            src={images.livingWide.src}
            width={images.livingWide.width}
            height={images.livingWide.height}
            alt={images.livingWide.alt}
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={70}
          />
          <LazyVideo
            src={videos.hero.src}
            width={videos.hero.width}
            height={videos.hero.height}
            label={hero.videoLabel}
            name="hero"
          />
        </div>
      </div>
      <div className="scrollcue" aria-hidden="true">
        {hero.scrollCue}
      </div>
      <div className="hero-copy wrap">
        <SplitHeading
          as="h1"
          text={hero.title}
          manual
          eyebrow={{ text: hero.label, spoken: hero.labelSpoken, className: 'label label-sand' }}
        />
        <div className="hero-row">
          <p>{hero.sub}</p>
          <div className="chips">
            {hero.chips.map((c) => (
              <span className="chip" key={c}>
                {c}
              </span>
            ))}
            <TransitionLink className="btn" href={hero.cta.href} event="cta_book_click" eventLabel="hero">
              {hero.cta.label} <ArrowRight />
            </TransitionLink>
          </div>
        </div>
      </div>
    </header>
  );
}
