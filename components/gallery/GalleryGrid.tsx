'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gallery, galleryFilters, galleryItems, type GalleryFilter } from '@/content/gallery';
import { gsap, isLiteDevice, MQ, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { track } from '@/lib/analytics';
import { PlayIcon } from '@/components/ui/icons';
import { GalleryFilters } from './GalleryFilters';
import { Lightbox } from './Lightbox';

const FILTER_KEYS = new Set(galleryFilters.map((f) => f.key));

function readFilter(): GalleryFilter {
  const f = new URLSearchParams(window.location.search).get('filter');
  return f && FILTER_KEYS.has(f as GalleryFilter) ? (f as GalleryFilter) : 'all';
}

/**
 * Filters (synced to ?filter=), a CSS-columns masonry grid with fixed aspect boxes (no CLS),
 * batch-in animation (rotateX −35° → 0), hover video previews on desktop, and the lightbox.
 */
export function GalleryGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const batch = useRef<ScrollTrigger[]>([]);
  const animateFilter = useRef(false);

  const visible = galleryItems.filter((it) => filter === 'all' || it.category === filter);

  // Initial filter from the URL; follow back/forward.
  useEffect(() => {
    setFilter(readFilter());
    const onPop = () => setFilter(readFilter());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tiles = gsap.utils.toArray<HTMLElement>('.gi');
        gsap.set(tiles, { opacity: 0, rotateX: -35, y: 60, transformPerspective: 900 });
        batch.current = ScrollTrigger.batch(tiles, {
          start: 'top 92%',
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, rotateX: 0, y: 0, stagger: 0.07, duration: 1, ease: 'power3.out', overwrite: true }),
        });
        return () => {
          batch.current = [];
          gsap.set(tiles, { clearProps: 'all' });
        };
      });
    },
    { scope: ref },
  );

  // Re-animate the grid after a filter change.
  useEffect(() => {
    if (!animateFilter.current) return;
    animateFilter.current = false;
    const run = contextSafe(() => {
      if (!window.matchMedia(MQ.motion).matches) return;
      batch.current.forEach((t) => t.kill());
      batch.current = [];
      const shown = gsap.utils.toArray<HTMLElement>('.gi:not([hidden])', ref.current);
      gsap.fromTo(
        shown,
        { opacity: 0, rotateX: -25, y: 40 },
        { opacity: 1, rotateX: 0, y: 0, stagger: 0.04, duration: 0.7, ease: 'power3.out', overwrite: true },
      );
      ScrollTrigger.refresh();
    });
    run();
  }, [filter, contextSafe]);

  const changeFilter = (f: GalleryFilter) => {
    if (f === filter) return;
    animateFilter.current = true;
    setFilter(f);
    const url = new URL(window.location.href);
    if (f === 'all') url.searchParams.delete('filter');
    else url.searchParams.set('filter', f);
    window.history.replaceState(window.history.state, '', url);
    track('gallery_filter', { filter: f });
  };

  const open = (id: string, el: HTMLElement) => {
    const i = visible.findIndex((v) => v.id === id);
    if (i < 0) return;
    opener.current = el;
    setPreview(null);
    setOpenIndex(i);
    track('gallery_open', { item: id });
  };

  const close = useCallback(() => {
    setOpenIndex(null);
    requestAnimationFrame(() => opener.current?.focus());
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setOpenIndex((i) => {
        if (i === null || visible.length === 0) return i;
        const next = (i + dir + visible.length) % visible.length;
        opener.current = ref.current?.querySelector<HTMLElement>(`[data-id="${visible[next]!.id}"]`) ?? opener.current;
        return next;
      });
    },
    [visible],
  );

  const canPreview = () =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    window.matchMedia(MQ.motion).matches &&
    !isLiteDevice();

  const current = openIndex !== null ? visible[openIndex] : undefined;

  return (
    <section className="band">
      <div className="wrap" ref={ref}>
        <p className="gallery-intro muted" data-up="">
          {gallery.intro}
        </p>
        <GalleryFilters value={filter} onChange={changeFilter} />
        <div className="grid-masonry">
          {galleryItems.map((it) => {
            const shown = filter === 'all' || it.category === filter;
            const isVideo = it.type === 'video';
            const thumb = isVideo ? it.poster! : it.src;
            return (
              <button
                key={it.id}
                type="button"
                className="gi"
                data-id={it.id}
                hidden={!shown}
                aria-label={`${isVideo ? gallery.playLabel : gallery.openLabel}: ${it.caption}`}
                onClick={(e) => open(it.id, e.currentTarget)}
                onMouseEnter={isVideo ? () => canPreview() && setPreview(it.id) : undefined}
                onMouseLeave={isVideo ? () => setPreview((p) => (p === it.id ? null : p)) : undefined}
              >
                <span className="media-box" style={{ aspectRatio: `${it.width} / ${it.height}` }}>
                  <Image
                    src={thumb}
                    width={it.width}
                    height={it.height}
                    alt={it.alt}
                    sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 400px"
                  />
                  {isVideo && preview === it.id ? (
                    <video src={it.src} muted loop playsInline autoPlay preload="auto" aria-hidden="true" />
                  ) : null}
                </span>
                {isVideo ? (
                  <span className="play" aria-hidden="true">
                    <PlayIcon />
                  </span>
                ) : null}
                <span className="cap" aria-hidden="true">
                  {it.caption}
                </span>
              </button>
            );
          })}
        </div>
        {visible.length === 0 ? <p className="muted">{gallery.emptyLabel}</p> : null}
      </div>
      {current ? (
        <Lightbox item={current} position={`${openIndex! + 1} / ${visible.length}`} onClose={close} onStep={step} />
      ) : null}
    </section>
  );
}
