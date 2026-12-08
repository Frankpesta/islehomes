'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { markRevealed, setIntroPending } from '@/lib/intro';
import { track, type AnalyticsEvent } from '@/lib/analytics';
import { BrandMark } from '@/components/ui/BrandMark';
import { useSmoothScroll } from './SmoothScroll';

type TransitionApi = { navigate: (href: string) => void };
const Ctx = createContext<TransitionApi | null>(null);

export function usePageTransition(): TransitionApi {
  const api = useContext(Ctx);
  if (!api) throw new Error('usePageTransition must be used inside <PageTransition>');
  return api;
}

function pathOf(href: string): string {
  return new URL(href, window.location.href).pathname;
}

/**
 * Lagoon curtain page transition: scaleY 0 → 1 from the bottom (0.55 s expo.in), route change,
 * then 1 → 0 from the top (0.7 s expo.out). Scroll resets to the top on every new page.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();
  const curtain = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLImageElement>(null);
  const covering = useRef(false);
  const firstPath = useRef(true);

  const navigate = useCallback(
    (href: string) => {
      const target = pathOf(href);
      if (target === window.location.pathname) {
        // Same page (or only the query changed): update the URL and go to the top.
        if (href !== window.location.pathname + window.location.search) router.push(href, { scroll: false });
        scrollTo(0, { immediate: false });
        return;
      }
      if (prefersReducedMotion() || !curtain.current || covering.current) {
        router.push(href);
        return;
      }
      covering.current = true;
      setIntroPending();
      router.prefetch(href);
      gsap
        .timeline()
        .set(curtain.current, { transformOrigin: '50% 100%', pointerEvents: 'auto' })
        .to(curtain.current, { scaleY: 1, duration: 0.55, ease: 'expo.in' })
        .to(mark.current, { opacity: 1, duration: 0.2 }, '-=0.1')
        .add(() => router.push(href, { scroll: false }));
    },
    [router, scrollTo],
  );

  // New route committed: reset scroll, then uncover.
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    scrollTo(0, { immediate: true });
    if (!covering.current) return;
    covering.current = false;
    const frame = requestAnimationFrame(() => {
      markRevealed();
      gsap
        .timeline()
        .set(curtain.current, { transformOrigin: '50% 0%' })
        .to(mark.current, { opacity: 0, duration: 0.2 })
        .to(curtain.current, { scaleY: 0, duration: 0.7, ease: 'expo.out' })
        .set(curtain.current, { pointerEvents: 'none' });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, scrollTo]);

  const api = useMemo(() => ({ navigate }), [navigate]);

  return (
    <Ctx.Provider value={api}>
      {children}
      <div className="curtain" ref={curtain} aria-hidden="true">
        <BrandMark ref={mark} size={120} />
      </div>
    </Ctx.Provider>
  );
}

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: string;
  /** Analytics event fired on click (e.g. cta_book_click). */
  event?: AnalyticsEvent;
  eventLabel?: string;
};

/** Internal link that plays the curtain transition. Modified clicks and new-tab links behave natively. */
export function TransitionLink({ href, onClick, event, eventLabel, target, ...rest }: TransitionLinkProps) {
  const { navigate } = usePageTransition();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (event) track(event, { from: window.location.pathname, label: eventLabel ?? href });
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (target && target !== '_self') return;
    e.preventDefault();
    navigate(href);
  };
  return <Link href={href} target={target} onClick={handle} {...rest} />;
}
