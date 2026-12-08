import type { Metadata } from 'next';
import { jsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { amenities } from '@/content/amenities';
import { PageMotion } from '@/components/motion/PageMotion';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Reveal } from '@/components/motion/primitives';
import { AmenityRing } from '@/components/amenities/AmenityRing';
import { AmenityGlyph } from '@/components/amenities/icons';

export const metadata: Metadata = pageMetadata('amenities');

export default function AmenitiesPage() {
  const { header, items } = amenities;
  return (
    <PageMotion>
      <JsonLd data={jsonLd.amenities()} />
      <div className="wrap phead">
        <span className="label">{header.label}</span>
        <SplitHeading as="h1" text={header.title} />
        <div className="sub">
          <Reveal as="p" className="muted">
            {header.sub}
          </Reveal>
        </div>
      </div>

      <AmenityRing />

      <section className="band">
        <div className="wrap">
          <SplitHeading text={amenities.listTitle} style={{ marginBottom: 40 }} />
          <ul className="alist" role="list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {items.map((a) => (
              <Reveal as="li" key={a.title}>
                <article>
                  <AmenityGlyph name={a.icon} />
                  <h3>{a.title}</h3>
                  <p className="muted">{a.description}</p>
                  {a.extraFee ? <span className="fee">{amenities.feeBadge}</span> : null}
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </PageMotion>
  );
}
