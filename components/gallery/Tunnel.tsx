'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { gallery, tunnelImages } from '@/content/gallery';
import { images } from '@/content/media';
import { gsap, isLiteDevice, MQ, useGSAP } from '@/lib/gsap';
import { onReveal } from '@/lib/intro';
import { SplitHeading } from '@/components/motion/SplitHeading';

// Fixed x/y offsets as fractions of the viewport, one per tunnel image.
const POS: [number, number][] = [
  [-0.3, -0.22],
  [0.3, -0.2],
  [-0.26, 0.22],
  [0.32, 0.2],
  [0, -0.3],
  [-0.36, 0],
  [0.37, -0.02],
  [-0.08, 0.3],
  [0.14, -0.12],
  [-0.18, -0.08],
  [0.22, 0.08],
  [0.05, 0.24],
];

// Mobile: two rows of photos (the first 6, then the rest).
const ROWS = [tunnelImages.slice(0, 6), tunnelImages.slice(6)];

/**
 * Gallery intro.
 * Desktop: 3D tunnel, pinned for 320% of the viewport. Photos fly from z −3200 → −900 (fade in) → 700
 * (fade out), staggered 0.32, at fixed x/y offsets; perspective 900 px. The title fades back. Lite
 * devices use 6 images over 200%.
 * Mobile (≤820 px): no pin. The title sits above two rows of photos that rise in as the page is
 * revealed, then slide in opposite directions as the intro scrolls away (scrubbed, transform only).
 * Without JS / reduced motion: the title alone on desktop, the title and static rows on mobile.
 */
export function Tunnel() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ motion: MQ.motion, mobile: MQ.mobile }, (ctx) => {
        const { motion, mobile } = ctx.conditions as { motion: boolean; mobile: boolean };
        if (!motion || mobile) return;
        const sec = ref.current;
        const pin = sec?.querySelector<HTMLElement>('.tunnel');
        if (!sec || !pin) return;
        const lite = isLiteDevice();
        const all = gsap.utils.toArray<HTMLElement>('.tunnel-stage img');
        const imgs = lite ? all.slice(0, 6) : all;
        gsap.set(all.slice(imgs.length), { display: 'none' });
        pin.classList.add('is-live');

        imgs.forEach((im, i) =>
          gsap.set(im, {
            xPercent: -50,
            yPercent: -50,
            x: () => POS[i]![0] * window.innerWidth,
            y: () => POS[i]![1] * window.innerHeight,
            z: -3200,
            opacity: 0,
          }),
        );
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sec,
            pin,
            start: 'top top',
            end: lite ? '+=200%' : '+=320%',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to('.tunnel-title', { opacity: 0, scale: 0.7, duration: 1 }, 0);
        imgs.forEach((im, i) =>
          tl.to(
            im,
            {
              keyframes: [
                { z: -900, opacity: 1, duration: 0.6, ease: 'none' },
                { z: 700, opacity: 0, duration: 0.6, ease: 'power1.in' },
              ],
            },
            0.15 + i * (lite ? 0.5 : 0.32),
          ),
        );

        return () => {
          pin.classList.remove('is-live');
          gsap.set(all, { clearProps: 'all' });
        };
      });

      mm.add(`${MQ.motion} and ${MQ.mobile}`, () => {
        const sec = ref.current;
        const rows = gsap.utils.toArray<HTMLElement>('.tunnel-row');
        const tiles = gsap.utils.toArray<HTMLElement>('.tunnel-row img');
        if (!sec || rows.length < 2) return;

        // Entrance: tiles rise in as the preloader / curtain lifts.
        gsap.set(tiles, { opacity: 0, y: 40, scale: 0.94 });
        const stop = onReveal(() =>
          gsap.to(tiles, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out', stagger: 0.06, delay: 0.25 }),
        );

        // Rows drift apart as the intro scrolls out of view.
        gsap.fromTo(rows[0]!, { x: 0 }, { x: () => -0.4 * window.innerWidth, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
        gsap.fromTo(rows[1]!, { x: 0 }, { x: () => 0.28 * window.innerWidth, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });

        return () => {
          stop();
          gsap.set([...rows, ...tiles], { clearProps: 'all' });
        };
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="gallery-title">
      <div className="tunnel">
        <div className="tunnel-pin">
          <div className="tunnel-stage" aria-hidden="true">
            {tunnelImages.map((key) => {
              const img = images[key];
              return (
                <Image
                  key={key}
                  src={img.src}
                  width={img.width}
                  height={img.height}
                  alt=""
                  sizes="24vw"
                  quality={60}
                />
              );
            })}
          </div>
        </div>
        <div className="tunnel-title">
          <div>
            <SplitHeading as="h1" id="gallery-title" text={gallery.title} />
            <p>{gallery.sub}</p>
          </div>
        </div>
        <div className="tunnel-strips" aria-hidden="true">
          {ROWS.map((row, r) => (
            <div className="tunnel-row" key={r}>
              {row.map((key) => {
                const img = images[key];
                return (
                  <Image
                    key={key}
                    src={img.src}
                    width={img.width}
                    height={img.height}
                    alt=""
                    sizes="62vw"
                    quality={60}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
