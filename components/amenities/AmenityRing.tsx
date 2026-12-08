'use client';

import Image from 'next/image';
import { useRef, useState, type CSSProperties } from 'react';
import { amenities } from '@/content/amenities';
import { images } from '@/content/media';
import { gsap, isLiteDevice, MQ, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * Nine cards on a cylinder: rotateY(i·40°) translateZ(R), R = (w/2)/tan(π/9) + 28, recomputed on refreshInit.
 * Pinned for 9 × 55% of the viewport (scrub 1); the ring turns rotateY 0 → −320° at rotateX −6°.
 * onUpdate sets the active amenity, cross-fades the copy and moves the progress dots.
 * Without JS / under reduced motion the ring sits still (CSS places the cards) showing the first amenity.
 */
export function AmenityRing() {
  const ref = useRef<HTMLElement>(null);
  const items = amenities.items;
  const n = items.length;
  const step = 360 / n;
  const [active, setActive] = useState(0);
  const current = items[active]!;

  useGSAP(
    () => {
      const sec = ref.current;
      const ring = sec?.querySelector<HTMLElement>('.ring');
      const pin = sec?.querySelector<HTMLElement>('.ring-pin');
      if (!sec || !ring || !pin) return;

      const radius = () => Math.round(ring.offsetWidth / 2 / Math.tan(Math.PI / n)) + 28;
      const place = () => ring.style.setProperty('--r', `${radius()}px`);
      place();
      ScrollTrigger.addEventListener('refreshInit', place);

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        let cur = 0;
        const per = isLiteDevice() ? 35 : 55;
        gsap.fromTo(
          ring,
          { rotateX: -6, rotateY: 0, z: () => -radius() * 0.35 },
          {
            rotateY: -(n - 1) * step,
            ease: 'none',
            scrollTrigger: {
              trigger: sec,
              pin,
              start: 'top top',
              end: () => '+=' + n * per + '%',
              scrub: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const i = Math.min(n - 1, Math.round(self.progress * (n - 1)));
                if (i === cur) return;
                cur = i;
                setActive(i);
                gsap.fromTo(
                  sec.querySelectorAll('.ring-copy h2, .ring-copy p'),
                  { opacity: 0, y: 14 },
                  { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, overwrite: true },
                );
              },
            },
          },
        );
        return () => {
          gsap.set(ring, { clearProps: 'transform' });
          setActive(0);
        };
      });

      return () => ScrollTrigger.removeEventListener('refreshInit', place);
    },
    { scope: ref },
  );

  return (
    <section className="ring-sec" ref={ref} aria-label={amenities.ringLabel}>
      <div className="ring-pin">
        <div className="ring-copy" aria-live="polite">
          <div className="num" aria-hidden="true">
            {String(active + 1).padStart(2, '0')}
          </div>
          <h2>{current.short}</h2>
          <p>{current.description}</p>
          <div className="dots" aria-hidden="true">
            {items.map((a, i) => (
              <i key={a.title} className={i === active ? 'on' : undefined} />
            ))}
          </div>
        </div>
        <div className="ring-wrap" aria-hidden="true">
          <div className="ring">
            {items.map((a, i) => {
              const img = images[a.image];
              return (
                <div className="rc" key={a.title} style={{ '--i': i } as CSSProperties}>
                  <Image src={img.src} width={img.width} height={img.height} alt="" sizes="260px" />
                  <span>{a.short}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
