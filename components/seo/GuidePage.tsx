import Image from 'next/image';
import { guides, guideUi, pages, updated, type Guide } from '@/content/seo';
import { images } from '@/content/media';
import { formatDate } from '@/lib/dates';
import { jsonLd } from '@/lib/seo';
import { PageMotion } from '@/components/motion/PageMotion';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { MaskReveal, Parallax, Reveal } from '@/components/motion/primitives';
import { TransitionLink } from '@/components/layout/PageTransition';
import { ArrowRight } from '@/components/ui/icons';
import { JsonLd } from './JsonLd';
import { FaqList } from './FaqList';
import { Breadcrumbs } from './Breadcrumbs';

/**
 * Long-form landing page in the site's design language: label + split H1, masked hero photo,
 * an "at a glance" fact card, article sections with photos and internal links, related FAQs,
 * links to the other guide, and a closing CTA. Server-rendered, so every word is crawlable.
 */
export function GuidePage({ guideKey, crumb }: { guideKey: Guide['key']; crumb: string }) {
  const g = guides[guideKey];
  const hero = images[g.hero];
  const others = (Object.keys(guides) as Guide['key'][]).filter((k) => k !== guideKey);

  return (
    <PageMotion>
      <JsonLd data={jsonLd.guide(guideKey, crumb, g.title)} />
      <article>
        <header className="wrap phead">
          <Breadcrumbs trail={[{ name: crumb }]} />
          <span className="label">{g.label}</span>
          <SplitHeading as="h1" text={g.title} />
          <div className="sub">
            <Reveal as="p" className="muted">
              {g.sub}
            </Reveal>
            <Reveal as="p" className="guide-date">
              {guideUi.updatedLabel} <time dateTime={updated[guideKey]}>{formatDate(updated[guideKey])}</time>
            </Reveal>
          </div>
        </header>

        <MaskReveal className="wide-img">
          <Parallax>
            <Image
              src={hero.src}
              width={hero.width}
              height={hero.height}
              alt={hero.alt}
              sizes="100vw"
              priority
              style={hero.focus ? { objectPosition: hero.focus } : undefined}
            />
          </Parallax>
        </MaskReveal>

        <div className="band">
          <div className="wrap guide">
            <aside className="guide-facts" aria-labelledby={`${guideKey}-facts`}>
              <Reveal>
                <h2 id={`${guideKey}-facts`}>{guideUi.factsTitle}</h2>
                <dl>
                  {g.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <TransitionLink className="btn" href="/book" event="cta_book_click" eventLabel={`guide-${guideKey}-facts`}>
                  Check availability
                </TransitionLink>
              </Reveal>
            </aside>

            <div className="guide-body">
              {g.sections.map((s) => {
                const img = s.image ? images[s.image] : null;
                return (
                  <section key={s.heading}>
                    <SplitHeading text={s.heading} />
                    {s.paragraphs.map((p) => (
                      <Reveal as="p" key={p.slice(0, 32)}>
                        {p}
                      </Reveal>
                    ))}
                    {s.bullets ? (
                      <Reveal as="ul">
                        {s.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </Reveal>
                    ) : null}
                    {img ? (
                      <Reveal as="figure">
                        <Image src={img.src} width={img.width} height={img.height} alt={img.alt} sizes="(max-width: 900px) 100vw, 760px" />
                        <figcaption>{img.alt}</figcaption>
                      </Reveal>
                    ) : null}
                    {s.links?.length ? (
                      <p className="faq-links">
                        {s.links.map((l) => (
                          <TransitionLink key={l.href} href={l.href}>
                            {l.label} →
                          </TransitionLink>
                        ))}
                      </p>
                    ) : null}
                  </section>
                );
              })}

              <section>
                <SplitHeading text={guideUi.faqTitle} />
                <FaqList indexes={g.faqIndexes} />
              </section>

              <nav className="guide-related" aria-label={guideUi.relatedTitle}>
                <h2>{guideUi.relatedTitle}</h2>
                <ul>
                  {others.map((k) => (
                    <li key={k}>
                      <TransitionLink href={pages[k].path}>{guides[k].title} →</TransitionLink>
                    </li>
                  ))}
                  <li>
                    <TransitionLink href="/faq">Frequently asked questions →</TransitionLink>
                  </li>
                  <li>
                    <TransitionLink href="/gallery">Photos of the apartment →</TransitionLink>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </article>

      <section className="band dark cta">
        <div className="orb" aria-hidden="true" />
        <div className="wrap" style={{ position: 'relative' }}>
          <span className="label">The Isle Homes · Enugu</span>
          <SplitHeading text={g.cta.title} />
          <TransitionLink className="btn" href={g.cta.button.href} event="cta_book_click" eventLabel={`guide-${guideKey}-cta`}>
            {g.cta.button.label} <ArrowRight />
          </TransitionLink>
        </div>
      </section>
    </PageMotion>
  );
}
