import { faqs } from '@/content/seo';
import { TransitionLink } from '@/components/layout/PageTransition';

/**
 * Accessible FAQ accordion built on <details>/<summary>: answers are in the HTML for search engines,
 * work without JS, and are keyboard operable by default.
 */
export function FaqList({ indexes, openFirst = false }: { indexes?: number[]; openFirst?: boolean }) {
  const list = indexes ? indexes.map((i) => faqs[i]!).filter(Boolean) : faqs;
  return (
    <div className="faq" data-up="">
      {list.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0}>
          <summary>
            <h3>{f.q}</h3>
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <div className="faq-a">
            <p>{f.a}</p>
            {f.links?.length ? (
              <p className="faq-links">
                {f.links.map((l) => (
                  <TransitionLink key={l.href} href={l.href}>
                    {l.label} →
                  </TransitionLink>
                ))}
              </p>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}
