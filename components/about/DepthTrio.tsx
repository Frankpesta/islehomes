'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { about } from '@/content/about';
import { images } from '@/content/media';
import { gsap, MQ, useGSAP } from '@/lib/gsap';

/**
 * Three photos in depth: the outer images rotate in from rotateY ±35° and z −200 (offset on y),
 * the centre one comes forward from z −300 / scale .85. Scrubbed across the section.
 */
export function DepthTrio() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const [left, centre, right] = gsap.utils.toArray<HTMLElement>('figure');
        const across = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true };
        if (left)
          gsap.fromTo(left, { rotateY: 35, z: -200, yPercent: 20 }, { rotateY: 0, z: 0, yPercent: -10, ease: 'none', scrollTrigger: across });
        if (centre)
          gsap.fromTo(
            centre,
            { z: -300, scale: 0.85 },
            { z: 0, scale: 1, ease: 'none', scrollTrigger: { ...across, end: 'center center' } },
          );
        if (right)
          gsap.fromTo(right, { rotateY: -35, z: -200, yPercent: 30 }, { rotateY: 0, z: 0, yPercent: -5, ease: 'none', scrollTrigger: across });
      });
    },
    { scope: ref },
  );

  return (
    <div className="wrap trio" ref={ref}>
      {about.trio.map((t, i) => {
        const img = images[t.image];
        return (
          <figure key={t.image}>
            <Image
              src={img.src}
              width={img.width}
              height={img.height}
              alt={t.alt}
              sizes={i === 1 ? '(max-width: 700px) 100vw, 40vw' : '(max-width: 700px) 50vw, 30vw'}
            />
          </figure>
        );
      })}
    </div>
  );
}
