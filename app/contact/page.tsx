import type { Metadata } from 'next';
import { jsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { contact } from '@/content/contact';
import { PageMotion } from '@/components/motion/PageMotion';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Reveal } from '@/components/motion/primitives';
import { ContactInfo } from '@/components/contact/ContactInfo';
import { ContactForm } from '@/components/contact/ContactForm';
import { MapEmbed } from '@/components/contact/MapEmbed';

export const metadata: Metadata = pageMetadata('contact');

export default function ContactPage() {
  const [first, second] = contact.intro;
  return (
    <PageMotion>
      <JsonLd data={jsonLd.contact()} />
      <div className="wrap phead" style={{ paddingBottom: 0 }}>
        <span className="label">{contact.header.label}</span>
        <SplitHeading as="h1" text={contact.header.title} />
      </div>
      <section className="band" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <div className="cgrid">
            <div>
              <Reveal as="p" style={{ fontSize: 18 }}>
                {first}
              </Reveal>
              <Reveal as="p" className="muted">
                {second}
              </Reveal>
              <ContactInfo />
            </div>
            <ContactForm />
          </div>
          <MapEmbed />
        </div>
      </section>
    </PageMotion>
  );
}
