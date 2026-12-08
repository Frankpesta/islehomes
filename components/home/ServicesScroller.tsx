'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { home } from '@/content/home';
import { images } from '@/content/media';
import { gsap, MQ, useGSAP } from '@/lib/gsap';
import { SplitHeading } from '@/components/motion/SplitHeading';

/**
 * Desktop: pinned horizontal scroll; distance = track width − viewport. Each image turns through
 * rotateY [−32, 0, 32] and scale [.86, 1, .86] as it crosses the screen (containerAnimation).
 * Mobile, reduced motion, no JS: a native scroll-snap carousel.
 */
export function ServicesScroller() {
  const ref = useRef<HTMLElement>(null);
  const { services } = home;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        const sec = ref.current;
        const wrap = sec?.querySelector<HTMLElement>('.hs-wrap');
        const track = sec?.querySelector<HTMLElement>('.hs-track');
        if (!sec || !wrap || !track) return;
        sec.classList.add('is-pinned');
        const dist = () => track.scrollWidth - window.innerWidth + window.innerWidth * 0.05;

        const hs = gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: sec,
            pin: wrap,
            start: 'top top',
            end: () => '+=' + dist(),
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>('.panel .ph').forEach((ph) => {
          gsap.fromTo(
            ph,
            { rotateY: -32, scale: 0.86 },
            {
              keyframes: { rotateY: [-32, 0, 32], scale: [0.86, 1, 0.86] },
              ease: 'none',
              scrollTrigger: { trigger: ph, containerAnimation: hs, start: 'left right', end: 'right left', scrub: true },
            },
          );
        });
        return () => sec.classList.remove('is-pinned');
      });
    },
    { scope: ref },
  );

  return (
    <section className="dark hs" ref={ref}>
      <div className="hs-wrap">
        <div className="wrap hs-head">
          <div>
            <span className="label">{services.label}</span>
            <SplitHeading text={services.title} />
          </div>
          <p className="muted">{services.sub}</p>
        </div>
        <div className="hs-track" role="list">
          {services.panels.map((p) => {
            const img = images[p.image];
            return (
              <div className="panel" role="listitem" key={p.title}>
                <div className="ph">
                  <Image src={img.src} width={img.width} height={img.height} alt={p.alt} sizes="(max-width: 820px) 78vw, 520px" />
                </div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
