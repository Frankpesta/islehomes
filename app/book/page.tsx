import type { Metadata } from 'next';
import { jsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { book } from '@/content/book';
import { PageMotion } from '@/components/motion/PageMotion';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Reveal } from '@/components/motion/primitives';
import { BookingForm } from '@/components/book/BookingForm';

export const metadata: Metadata = pageMetadata('book');

export default function BookPage() {
  return (
    <PageMotion>
      <JsonLd data={jsonLd.book()} />
      <div className="wrap phead" style={{ paddingBottom: 0 }}>
        <span className="label">{book.header.label}</span>
        <SplitHeading as="h1" text={book.header.title} />
        <div className="sub">
          <Reveal as="p" className="muted">
            {book.header.sub}
          </Reveal>
        </div>
      </div>
      <section className="band" style={{ paddingTop: 48 }}>
        <BookingForm />
      </section>
    </PageMotion>
  );
}
