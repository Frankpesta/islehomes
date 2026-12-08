import type { Metadata } from 'next';
import { home } from '@/content/home';
import { faqPage, homeFaqIndexes } from '@/content/seo';
import { jsonLd, pageMetadata } from '@/lib/seo';
import { PageMotion } from '@/components/motion/PageMotion';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Reveal, WordReveal } from '@/components/motion/primitives';
import { TransitionLink } from '@/components/layout/PageTransition';
import { Hero } from '@/components/home/Hero';
import { RoomDeck } from '@/components/home/RoomDeck';
import { ServicesScroller } from '@/components/home/ServicesScroller';
import { TourVideo } from '@/components/home/TourVideo';
import { BookCta } from '@/components/home/BookCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqList } from '@/components/seo/FaqList';

export const metadata: Metadata = pageMetadata('home');

export default function HomePage() {
  const { intro } = home;
  return (
    <PageMotion>
      <JsonLd data={jsonLd.home()} />
      <Hero />

      <section className="band">
        <div className="wrap intro">
          <div>
            <span className="label">{intro.label}</span>
            <SplitHeading text={intro.title} />
          </div>
          <div>
            <WordReveal className="big" text={intro.body} />
            <Reveal>
              <TransitionLink className="btn ghost" href={intro.cta.href}>
                {intro.cta.label}
              </TransitionLink>
            </Reveal>
          </div>
        </div>
      </section>

      <RoomDeck />
      <ServicesScroller />
      <TourVideo />

      <section className="band faq-band" aria-labelledby="home-faq">
        <div className="wrap faq-grid">
          <div>
            <span className="label">{faqPage.homeLabel}</span>
            <SplitHeading text={faqPage.homeTitle} id="home-faq" />
            <Reveal>
              <TransitionLink className="btn ghost" href="/faq">
                {faqPage.homeAll}
              </TransitionLink>
            </Reveal>
          </div>
          <FaqList indexes={homeFaqIndexes} />
        </div>
      </section>

      <BookCta />
    </PageMotion>
  );
}
