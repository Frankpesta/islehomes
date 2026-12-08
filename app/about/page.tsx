import type { Metadata } from 'next';
import { jsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import Image from 'next/image';
import { about } from '@/content/about';
import { images } from '@/content/media';
import { PageMotion } from '@/components/motion/PageMotion';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Counter, MaskReveal, Parallax, Reveal, WordReveal } from '@/components/motion/primitives';
import { TransitionLink } from '@/components/layout/PageTransition';
import { DepthTrio } from '@/components/about/DepthTrio';
import { BriefcaseIcon, HomeIcon } from '@/components/ui/icons';

export const metadata: Metadata = pageMetadata('about');

const stayIcons = { home: HomeIcon, briefcase: BriefcaseIcon };

export default function AboutPage() {
  const { header, wide, story, stays, closing } = about;
  const wideImg = images[wide.image];

  return (
    <PageMotion>
      <JsonLd data={jsonLd.about()} />
      <div className="wrap phead">
        <span className="label">{header.label}</span>
        <SplitHeading as="h1" text={header.title} />
        <div className="sub">
          <Reveal as="p" className="muted">
            {header.sub}
          </Reveal>
          <Reveal>
            <TransitionLink className="btn" href={header.cta.href} event="cta_book_click" eventLabel="about-header">
              {header.cta.label}
            </TransitionLink>
          </Reveal>
        </div>
      </div>

      <MaskReveal className="wide-img">
        <Parallax>
          <Image
            src={wideImg.src}
            width={wideImg.width}
            height={wideImg.height}
            alt={wide.alt}
            sizes="100vw"
            priority
            style={wideImg.focus ? { objectPosition: wideImg.focus } : undefined}
          />
        </Parallax>
      </MaskReveal>

      <section className="band">
        <div className="wrap story">
          <WordReveal className="lead" text={story.lead} />
          <div>
            {story.paragraphs.map((p) => (
              <Reveal as="p" key={p.slice(0, 24)}>
                {p}
              </Reveal>
            ))}
            <div className="stats">
              {story.stats.map((s) => (
                <div key={s.caption}>
                  <Counter value={s.value} />
                  <span>{s.caption}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }} aria-label="Inside the apartment">
        <DepthTrio />
      </section>

      <section className="band dark stays">
        <div className="wrap">
          <span className="label">{stays.label}</span>
          <SplitHeading text={stays.title} />
          <div className="duo">
            {stays.cards.map((c) => {
              const Icon = stayIcons[c.icon];
              return (
                <Reveal as="article" key={c.title}>
                  <Icon />
                  <h3>{c.title}</h3>
                  <p className="muted">{c.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band closing">
        <div className="wrap">
          <WordReveal as="blockquote" className="quote" text={closing.quote} />
          <Reveal as="p" className="muted">
            {closing.body}
          </Reveal>
          <Reveal>
            <TransitionLink className="btn" href={closing.cta.href} event="cta_book_click" eventLabel="about-closing">
              {closing.cta.label}
            </TransitionLink>
          </Reveal>
        </div>
      </section>
    </PageMotion>
  );
}
