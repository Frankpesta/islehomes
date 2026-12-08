'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { GalleryItem } from '@/content/gallery';
import { gallery } from '@/content/gallery';
import { useSmoothScroll } from '@/components/layout/SmoothScroll';
import { ChevronLeft, ChevronRight, CloseIcon } from '@/components/ui/icons';

type Props = {
  item: GalleryItem;
  position: string;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
};

/**
 * Full-screen viewer: prev/next buttons, ← → and Esc keys, swipe on touch, focus trap, caption.
 * Videos play with controls and stop when closed (unmounted). Smooth scroll pauses while open.
 */
export function Lightbox({ item, position, onClose, onStep }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    stop();
    closeBtn.current?.focus();
    return () => start();
  }, [stop, start]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') onStep(-1);
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'Tab' && ref.current) {
        const focusables = Array.from(
          ref.current.querySelectorAll<HTMLElement>('button, video[controls], [tabindex]:not([tabindex="-1"])'),
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        const active = document.activeElement as HTMLElement | null;
        if (!ref.current.contains(active)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, onStep]);

  const t = gallery.lightbox;

  return createPortal(
    <div
      ref={ref}
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label={t.label}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        const p = e.touches[0];
        touch.current = p ? { x: p.clientX, y: p.clientY } : null;
      }}
      onTouchEnd={(e) => {
        const s = touch.current;
        const p = e.changedTouches[0];
        touch.current = null;
        if (!s || !p) return;
        const dx = p.clientX - s.x;
        const dy = p.clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) onStep(dx < 0 ? 1 : -1);
      }}
    >
      <button ref={closeBtn} type="button" className="x" aria-label={t.close} onClick={onClose}>
        <CloseIcon />
      </button>
      <button type="button" className="pv" aria-label={t.prev} onClick={() => onStep(-1)}>
        <ChevronLeft />
      </button>
      <div className="lb-body" key={item.id}>
        {item.type === 'video' ? (
          <video
            src={item.src}
            poster={item.poster}
            width={item.width}
            height={item.height}
            controls
            autoPlay
            muted
            loop
            playsInline
            aria-label={item.alt}
          />
        ) : (
          <Image src={item.src} width={item.width} height={item.height} alt={item.alt} sizes="100vw" quality={85} />
        )}
      </div>
      <button type="button" className="nx" aria-label={t.next} onClick={() => onStep(1)}>
        <ChevronRight />
      </button>
      <p aria-live="polite">
        {item.caption} <span style={{ opacity: 0.7 }}>· {position}</span>
      </p>
    </div>,
    document.body,
  );
}
