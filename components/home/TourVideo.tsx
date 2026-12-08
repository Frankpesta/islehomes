'use client';

import { useRef } from 'react';
import { home } from '@/content/home';
import { videos } from '@/content/media';
import { gsap, MQ, useGSAP } from '@/lib/gsap';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Counter } from '@/components/motion/primitives';
import { LazyVideo } from '@/components/ui/LazyVideo';

/** The walkthrough frame swings up from rotateX 28° (scale .82, opacity .4) to flat between top 95% and top 30%. */
export function TourVideo() {
  const ref = useRef<HTMLElement>(null);
  const { tour } = home;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          '.tour-frame',
          { rotateX: 28, scale: 0.82, opacity: 0.4 },
          {
            rotateX: 0,
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.tour-frame', start: 'top 95%', end: 'top 30%', scrub: true },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section className="band tour" ref={ref}>
      <div className="wrap">
        <span className="label">{tour.label}</span>
        <SplitHeading text={tour.title} />
        <figure className="tour-frame">
          <LazyVideo
            src={videos.tour.src}
            poster={videos.tour.poster}
            width={videos.tour.width}
            height={videos.tour.height}
            label={tour.videoLabel}
            name="tour"
          />
          <figcaption>{tour.caption}</figcaption>
        </figure>
        <div className="loc">
          {tour.stats.map((s) => (
            <div key={s.caption}>
              <Counter value={s.value} />
              <span>{s.caption}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
