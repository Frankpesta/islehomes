import type { Metadata } from 'next';
import { site } from '@/content/site';
import { TransitionLink } from '@/components/layout/PageTransition';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="nf">
      <div>
        <div className="code" aria-hidden="true">
          404
        </div>
        <h1>This room doesn&apos;t exist</h1>
        <p className="muted">The page you were looking for has moved or was never here.</p>
        <div className="actions">
          <TransitionLink className="btn ghost" href="/">
            Back to Home
          </TransitionLink>
          <TransitionLink className="btn" href={site.bookCta.href} event="cta_book_click" eventLabel="404">
            {site.bookCta.label}
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
