'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useRef, useState } from 'react';
import { site } from '@/content/site';
import { BrandMark } from '@/components/ui/BrandMark';
import { TransitionLink } from './PageTransition';
import { MobileMenu } from './MobileMenu';

export function isActive(pathname: string, href: string): boolean {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
}

/** Fixed nav pill: logo, five links with an active state, coral Book now; burger below 980 px. */
export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <nav className="nav" aria-label="Main">
        <TransitionLink href="/" className="logo" aria-label={`${site.shortName} home`} onClick={close}>
          <BrandMark size={56} priority />
          {site.shortName}
        </TransitionLink>
        <ul className="links">
          {site.nav.map((item) => (
            <li key={item.href}>
              <TransitionLink
                href={item.href}
                aria-current={isActive(pathname, item.href) ? 'page' : undefined}
              >
                {item.label}
              </TransitionLink>
            </li>
          ))}
        </ul>
        <TransitionLink
          className="btn"
          href={site.bookCta.href}
          event="cta_book_click"
          eventLabel="nav"
          aria-current={isActive(pathname, site.bookCta.href) ? 'page' : undefined}
        >
          {site.bookCta.label}
        </TransitionLink>
        <button
          ref={burger}
          type="button"
          className="burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </nav>
      <MobileMenu open={open} onClose={close} burgerRef={burger} pathname={pathname} />
    </>
  );
}
