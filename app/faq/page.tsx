import type { Metadata } from 'next';
import { faqPage } from '@/content/seo';
import { jsonLd, pageMetadata } from '@/lib/seo';
import { PageMotion } from '@/components/motion/PageMotion';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Reveal } from '@/components/motion/primitives';
import { TransitionLink } from '@/components/layout/PageTransition';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqList } from '@/components/seo/FaqList';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';

export const metadata: Metadata = pageMetadata('faq');

export default function FaqPage() {
  return (
    <PageMotion>
      <JsonLd data={jsonLd.faq()} />
      <div className="wrap phead" style={{ paddingBottom: 0 }}>
        <Breadcrumbs trail={[{ name: 'FAQs' }]} />
        <span className="label">{faqPage.label}</span>
        <SplitHeading as="h1" text={faqPage.title} />
        <div className="sub">
          <Reveal as="p" className="muted">
            {faqPage.sub}
          </Reveal>
        </div>
      </div>
      <section className="band" style={{ paddingTop: 48 }}>
        <div className="wrap faq-grid">
          <div className="faq-aside">
            <Reveal as="p" className="muted">
              {faqPage.more} {faqPage.moreBody}
            </Reveal>
            <Reveal>
              <TransitionLink className="btn ghost" href={faqPage.moreCta.href}>
                {faqPage.moreCta.label}
              </TransitionLink>
            </Reveal>
          </div>
          <FaqList openFirst />
        </div>
      </section>
    </PageMotion>
  );
}
