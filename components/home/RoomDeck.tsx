'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { home } from '@/content/home';
import { images } from '@/content/media';
import { gsap, isLiteDevice, MQ, useGSAP } from '@/lib/gsap';
import { TransitionLink } from '@/components/layout/PageTransition';

/**
 * Pinned 3D card stack. Pin top top, end += cards × 90%, scrub 1, perspective 1600 px.
 * Card i+1 rises (yPercent 115 → 0, rotateX −30 → 0) while card i tips back
 * (scale .86, rotateX 18, z −200) and darkens (brightness .55).
 * Without JS / under reduced motion the cards are simply stacked in the page flow.
 */
export function RoomDeck() {
  const ref = useRef<HTMLElement>(null);
  const { cards } = home.deck;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const deck = ref.current?.querySelector<HTMLElement>('.deck');
        const els = gsap.utils.toArray<HTMLElement>('.dcard');
        if (!deck || els.length < 2) return;
        deck.classList.add('is-3d');
        gsap.set(els, { zIndex: (i) => i, willChange: 'transform, filter', filter: 'brightness(1)' });
        gsap.set(els.slice(1), { yPercent: 115, rotateX: -30 });

        const per = isLiteDevice() ? 60 : 90;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ref.current,
            pin: deck,
            start: 'top top',
            end: () => '+=' + els.length * per + '%',
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        els.slice(1).forEach((card, i) => {
          tl.to(els[i]!, { scale: 0.86, rotateX: 18, z: -200, yPercent: -6, duration: 1, ease: 'power2.inOut' }, i)
            // PRD §6 allows filter on the deck only. The design snaps dark as the card tips back; darken early to match.
            .to(els[i]!, { filter: 'brightness(0.55)', duration: 0.3, ease: 'power1.out' }, i)
            .to(card, { yPercent: 0, rotateX: 0, duration: 1, ease: 'power2.inOut' }, i);
        });
        tl.to({}, { duration: 0.4 });

        return () => {
          deck.classList.remove('is-3d');
          gsap.set(els, { clearProps: 'all' });
        };
      });
    },
    { scope: ref },
  );

  return (
    <section className="deck-sec" ref={ref} aria-label={home.deck.label}>
      <div className="deck">
        <div className="deck-stage">
          {cards.map((card) => {
            const img = images[card.image];
            return (
              <article className="dcard" key={card.n}>
                <div className="ph">
                  <Image
                    src={img.src}
                    width={img.width}
                    height={img.height}
                    alt={card.alt}
                    sizes="(max-width: 760px) 100vw, 60vw"
                  />
                </div>
                <div className="tx">
                  <span className="n" aria-hidden="true">
                    {card.n}
                  </span>
                  <div>
                    <h3>{card.title}</h3>
                    <p className="muted">{card.body}</p>
                  </div>
                  <TransitionLink
                    className={card.cta.primary ? 'btn' : 'btn ghost'}
                    href={card.cta.href}
                    event={card.cta.href === '/book' ? 'cta_book_click' : undefined}
                    eventLabel="deck"
                  >
                    {card.cta.label}
                  </TransitionLink>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
