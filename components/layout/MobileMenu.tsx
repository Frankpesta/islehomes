'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { site } from '@/content/site';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';
import { TransitionLink } from './PageTransition';
import { useSmoothScroll } from './SmoothScroll';
import { isActive } from './Nav';

type Props = {
  open: boolean;
  onClose: () => void;
  burgerRef: RefObject<HTMLButtonElement | null>;
  pathname: string;
};

/**
 * Full-screen lagoon menu: circular clip-path reveal (CSS) + staggered 3D link entrance (GSAP).
 * Focus is trapped between the burger and the menu links, Esc closes, page scroll is locked.
 */
export function MobileMenu({ open, onClose, burgerRef, pathname }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { stop, start } = useSmoothScroll();
  const items = [...site.nav, { ...site.bookCta, book: true }];

  // Link entrance.
  useGSAP(
    () => {
      if (!open || prefersReducedMotion()) return;
      gsap.fromTo(
        'a',
        { yPercent: 80, rotateX: -60, opacity: 0 },
        { yPercent: 0, rotateX: 0, opacity: 1, stagger: 0.06, duration: 0.8, delay: 0.25, ease: 'expo.out' },
      );
    },
    { scope: ref, dependencies: [open] },
  );

  // Scroll lock, focus management, Esc and focus trap.
  useEffect(() => {
    if (!open) return;
    stop();
    const menu = ref.current;
    const burger = burgerRef.current;
    const links = () => Array.from(menu?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
    links()[0]?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        burger?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = [burger, ...links()].filter(Boolean) as HTMLElement[];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!first || !last) return;
      if (!focusables.includes(active as HTMLElement)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      start();
    };
  }, [open, onClose, burgerRef, stop, start]);

  // Close when crossing above the breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 981px)');
    const onChange = () => mq.matches && onClose();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [onClose]);

  return (
    <div
      ref={ref}
      id="mobile-menu"
      className={open ? 'menu open' : 'menu'}
      role="dialog"
      aria-modal={open ? true : undefined}
      aria-label="Menu"
      aria-hidden={!open}
      inert={!open}
    >
      {items.map((item) => (
        <TransitionLink
          key={item.href}
          href={item.href}
          className={'book' in item ? 'menu-book' : undefined}
          aria-current={isActive(pathname, item.href) ? 'page' : undefined}
          event={'book' in item ? 'cta_book_click' : undefined}
          eventLabel="menu"
          onClick={onClose}
        >
          {item.label}
        </TransitionLink>
      ))}
      <small>{site.menuFootnote}</small>
    </div>
  );
}
