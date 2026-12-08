import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join, parse } from 'node:path';
import { site } from '@/content/site';
import { images } from '@/content/media';
import { pages, type PageKey } from '@/content/seo';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const eyebrows: Record<PageKey, string> = {
  home: 'Serviced apartment · Enugu',
  about: 'About us',
  gallery: 'Our Gallery',
  amenities: 'Amenities',
  contact: 'Contact us',
  book: 'Book now',
  faq: 'FAQs',
  whereToStay: 'Enugu travel guide',
  airport: 'Near Akanu Ibiam International Airport',
};

const headlines: Partial<Record<PageKey, string>> = {
  home: 'Experience Luxury Living',
  gallery: 'Inside our serviced apartment',
  amenities: '24/7 power, Wi-Fi, security & more',
  book: 'Reserve your stay',
  faq: 'Before you stay',
  whereToStay: 'Where to stay in Enugu',
  airport: '4 minutes from Enugu airport',
};

async function dataUrl(publicPath: string, mime: string): Promise<string> {
  const buf = await readFile(join(process.cwd(), 'public', publicPath));
  return `data:${mime};base64,${buf.toString('base64')}`;
}

export function ogAlt(key: PageKey): string {
  return `${headlines[key] ?? pages[key].title} — ${site.name}, serviced apartment in Enugu`;
}

/** Share card: the page's photo under a lagoon gradient, the logo, an eyebrow and a headline. */
export async function ogImage(key: PageKey) {
  const photo = images[pages[key].image];
  const [bg, mark, fraunces, manropeSemi, manropeMed] = await Promise.all([
    // next/og can't decode WebP: read the photo's JPEG twin from assets/og (`pnpm og:photos`).
    readFile(join(process.cwd(), 'assets/og', `${parse(photo.src).name}.jpg`)).then((b) => `data:image/jpeg;base64,${b.toString('base64')}`),
    dataUrl(site.brand.mark, 'image/png'),
    readFile(join(process.cwd(), 'assets/fonts/Fraunces-Light.ttf')),
    readFile(join(process.cwd(), 'assets/fonts/Manrope-SemiBold.ttf')),
    readFile(join(process.cwd(), 'assets/fonts/Manrope-Medium.ttf')),
  ]);
  const headline = headlines[key] ?? pages[key].title.split(' · ')[0]!;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#0e2c30', fontFamily: 'Manrope' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} alt="" width={1200} height={630} style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, objectFit: 'cover' }} />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: 'flex',
            backgroundImage: 'linear-gradient(180deg, rgba(8,26,28,.55) 0%, rgba(8,26,28,.35) 30%, rgba(8,26,28,.7) 60%, rgba(8,26,28,.97) 100%)',
          }}
        />
        <div style={{ position: 'absolute', left: 64, top: 52, display: 'flex', alignItems: 'center', color: '#f5f3ef' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mark} alt="" width={108} height={Math.round((108 * site.brand.markHeight) / site.brand.markWidth)} />
          <div style={{ marginLeft: 16, fontSize: 34, fontFamily: 'Fraunces', fontWeight: 300 }}>{site.name}</div>
        </div>
        <div style={{ position: 'absolute', left: 64, right: 64, bottom: 56, display: 'flex', flexDirection: 'column', color: '#f5f3ef' }}>
          <div style={{ fontSize: 26, color: '#ff6a3d', fontWeight: 600, marginBottom: 14 }}>{eyebrows[key]}</div>
          <div style={{ fontSize: 80, lineHeight: 1.02, fontFamily: 'Fraunces', fontWeight: 300, letterSpacing: -2 }}>{headline}</div>
          <div style={{ fontSize: 26, marginTop: 18, opacity: 0.88 }}>
            3-bedroom serviced apartment · 4 min from Akanu Ibiam International Airport
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Fraunces', data: fraunces, weight: 300, style: 'normal' },
        { name: 'Manrope', data: manropeMed, weight: 500, style: 'normal' },
        { name: 'Manrope', data: manropeSemi, weight: 600, style: 'normal' },
      ],
    },
  );
}
