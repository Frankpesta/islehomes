/**
 * SEO helpers: per-page metadata and a connected schema.org JSON-LD graph.
 *
 * Every page emits ONE <script type="application/ld+json"> with an @graph containing the shared
 * entities (Organization, WebSite, LodgingBusiness, Apartment) plus the page's own nodes
 * (WebPage subtype, BreadcrumbList, and FAQPage / ImageGallery / Article / VideoObject where relevant).
 * Nodes reference each other by @id, so Google sees one coherent entity: The Isle Homes, Enugu.
 */
import type { Metadata } from 'next';
import { site } from '@/content/site';
import { amenityItems } from '@/content/amenities';
import { images, videos, type ImageKey, type MediaVideo } from '@/content/media';
import { faqs, pages, published, updated, type PageKey } from '@/content/seo';
import { siteUrl } from './public-env';

export const abs = (path: string): string => (path.startsWith('http') ? path : `${siteUrl}${path === '/' ? '' : path}`);

/** Index only the production deployment (Vercel previews and local dev are noindex). */
export function isIndexable(): boolean {
  if (process.env.SEO_NOINDEX === '1') return false;
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV === 'production';
  return process.env.NODE_ENV === 'production';
}

export const ids = {
  organization: `${siteUrl}/#organization`,
  website: `${siteUrl}/#website`,
  lodging: `${siteUrl}/#lodging`,
  apartment: `${siteUrl}/#apartment`,
  logo: `${siteUrl}/#logo`,
};

/** Page metadata: absolute title, description, canonical, Open Graph and Twitter. */
export function pageMetadata(key: PageKey, extra: Partial<Metadata> = {}): Metadata {
  const p = pages[key];
  const url = abs(p.path);
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: key === 'whereToStay' || key === 'airport' ? 'article' : 'website',
      url,
      title: p.title,
      description: p.description,
      siteName: site.name,
      locale: 'en_NG',
    },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description },
    ...extra,
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD nodes                                                        */
/* ------------------------------------------------------------------ */

type Node = Record<string, unknown>;

export function imageObject(key: ImageKey, id?: string): Node {
  const i = images[key];
  return {
    '@type': 'ImageObject',
    ...(id ? { '@id': id } : {}),
    url: abs(i.src),
    contentUrl: abs(i.src),
    width: i.width,
    height: i.height,
    caption: i.alt,
    name: i.caption,
  };
}

const isoDuration = (s: number) => `PT${Math.floor(s / 60) ? `${Math.floor(s / 60)}M` : ''}${s % 60}S`;

export function videoObject(v: MediaVideo, pagePath: string): Node {
  return {
    '@type': 'VideoObject',
    '@id': `${abs(pagePath)}#video-${v.src.split('/').pop()?.replace(/\.mp4$/, '')}`,
    name: v.title,
    description: v.description,
    thumbnailUrl: [abs(v.poster)],
    contentUrl: abs(v.src),
    uploadDate: `${v.published}T09:00:00+01:00`,
    duration: isoDuration(v.duration),
    width: v.width,
    height: v.height,
    inLanguage: 'en-NG',
    publisher: { '@id': ids.organization },
  };
}

function postalAddress(): Node {
  const c = site.contact;
  return {
    '@type': 'PostalAddress',
    ...(c.address ? { streetAddress: c.address } : {}),
    addressLocality: site.city,
    addressRegion: 'Enugu State',
    addressCountry: 'NG',
  };
}

function organization(): Node {
  const c = site.contact;
  return {
    '@type': 'Organization',
    '@id': ids.organization,
    name: site.name,
    alternateName: ['Isle Homes', 'Isle Homes Enugu', site.legalName],
    legalName: site.legalName,
    url: abs('/'),
    logo: {
      '@type': 'ImageObject',
      '@id': ids.logo,
      url: abs(site.brand.logo),
      contentUrl: abs(site.brand.logo),
      width: site.brand.logoWidth,
      height: site.brand.logoHeight,
      caption: site.name,
    },
    image: { '@id': ids.logo },
    ...(site.social.length ? { sameAs: site.social.map((s) => s.url) } : {}),
    ...(c.phone || c.email
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'reservations',
            areaServed: 'NG',
            availableLanguage: ['English'],
            ...(c.phone ? { telephone: c.phone } : {}),
            ...(c.email ? { email: c.email } : {}),
          },
        }
      : {}),
  };
}

function website(): Node {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: abs('/'),
    name: site.name,
    alternateName: 'Isle Homes Enugu',
    description: pages.home.description,
    inLanguage: 'en-NG',
    publisher: { '@id': ids.organization },
  };
}

const amenityFeatures = () =>
  amenityItems.map((a) => ({
    '@type': 'LocationFeatureSpecification',
    name: a.extraFee ? `${a.title} (extra fee)` : a.title,
    value: true,
  }));

function lodging(): Node {
  const c = site.contact;
  const mapQuery = encodeURIComponent(c.address ? `${c.address}, ${site.city}` : c.mapFallbackQuery);
  return {
    '@type': 'LodgingBusiness',
    '@id': ids.lodging,
    name: site.name,
    alternateName: ['Isle Homes Enugu', site.legalName],
    description:
      'Luxury three-bedroom serviced apartment for short-term lets in a secure, serene setting in Enugu, Nigeria — 4 minutes from Akanu Ibiam International Airport and 10 minutes from the city centre. 24/7 power, complimentary Wi-Fi, en-suite bathrooms, security and concierge.',
    url: abs('/'),
    logo: { '@id': ids.logo },
    image: (['livingWide', 'bedroomMaster', 'kitchenWide', 'livingTv', 'bathroomGlass', 'gardenWalkway', 'exterior', 'entranceGate'] as ImageKey[]).map(
      (k) => imageObject(k),
    ),
    address: postalAddress(),
    ...(site.geo.latitude && site.geo.longitude
      ? { geo: { '@type': 'GeoCoordinates', latitude: site.geo.latitude, longitude: site.geo.longitude } }
      : {}),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
    areaServed: { '@type': 'City', name: 'Enugu', containedInPlace: { '@type': 'State', name: 'Enugu State' } },
    ...(c.phone ? { telephone: c.phone } : {}),
    ...(c.email ? { email: c.email } : {}),
    ...(site.checkinTime ? { checkinTime: site.checkinTime } : {}),
    ...(site.checkoutTime ? { checkoutTime: site.checkoutTime } : {}),
    numberOfRooms: 3,
    amenityFeature: amenityFeatures(),
    knowsLanguage: 'en',
    parentOrganization: { '@id': ids.organization },
    containsPlace: { '@id': ids.apartment },
    ...(site.social.length ? { sameAs: site.social.map((s) => s.url) } : {}),
    potentialAction: {
      '@type': 'ReserveAction',
      target: { '@type': 'EntryPoint', urlTemplate: abs('/book'), actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] },
      result: { '@type': 'LodgingReservation', name: 'Booking request at The Isle Homes' },
    },
  };
}

function apartment(): Node {
  return {
    '@type': 'Apartment',
    '@id': ids.apartment,
    name: 'The Isle Homes · 3-bedroom serviced apartment',
    description:
      'Stylishly furnished three-bedroom apartment with en-suite bathrooms, a large living room, a fully equipped kitchen and an outdoor garden, for short-term lets in Enugu.',
    numberOfBedrooms: 3,
    accommodationCategory: 'Serviced apartment',
    amenityFeature: amenityFeatures(),
    image: (['livingWide', 'bedroomMaster', 'bathroomGlass', 'kitchenWide'] as ImageKey[]).map((k) => imageObject(k)),
    containedInPlace: { '@id': ids.lodging },
    address: postalAddress(),
  };
}

type Crumb = { name: string; path: string };

function breadcrumbs(path: string, trail: Crumb[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(path)}#breadcrumb`,
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage' | 'CheckoutPage';

function webPage(key: PageKey, type: PageType | PageType[], crumbTrail: Crumb[] | null, extra: Node = {}): Node[] {
  const p = pages[key];
  const url = abs(p.path);
  const nodes: Node[] = [
    {
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name: p.title,
      description: p.description,
      inLanguage: 'en-NG',
      isPartOf: { '@id': ids.website },
      about: { '@id': ids.lodging },
      primaryImageOfPage: imageObject(p.image, `${url}#primaryimage`),
      datePublished: published,
      dateModified: updated[key],
      ...(crumbTrail ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
      ...extra,
    },
  ];
  if (crumbTrail) nodes.push(breadcrumbs(p.path, crumbTrail));
  return nodes;
}

function graph(nodes: Node[]): string {
  const data = { '@context': 'https://schema.org', '@graph': [organization(), website(), lodging(), apartment(), ...nodes] };
  // Escape "<" so the JSON can never close the <script> tag.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/* ------------------------------------------------------------------ */
/* Page graphs                                                          */
/* ------------------------------------------------------------------ */

const crumb = (key: PageKey, name: string): Crumb[] => [{ name, path: pages[key].path }];

export const jsonLd = {
  home: () =>
    graph([
      ...webPage('home', 'WebPage', null, {
        video: [{ '@id': `${abs('/')}#video-${videos.hero.src.split('/').pop()?.replace(/\.mp4$/, '')}` }],
      }),
      videoObject(videos.hero, '/'),
      videoObject(videos.tour, '/'),
    ]),
  about: () => graph(webPage('about', 'AboutPage', crumb('about', 'About us'))),
  amenities: () =>
    graph(
      webPage('amenities', 'WebPage', crumb('amenities', 'Amenities'), {
        mainEntity: {
          '@type': 'ItemList',
          name: 'Amenities at The Isle Homes, Enugu',
          numberOfItems: amenityItems.length,
          itemListElement: amenityItems.map((a, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: a.title,
            description: a.description,
          })),
        },
      }),
    ),
  contact: () => graph(webPage('contact', 'ContactPage', crumb('contact', 'Contact us'))),
  book: () => graph(webPage('book', 'WebPage', crumb('book', 'Book now'))),
  gallery: (items: { src: string; alt: string; caption: string; width: number; height: number; type: string }[]) => {
    const url = abs(pages.gallery.path);
    return graph([
      ...webPage('gallery', ['CollectionPage'], crumb('gallery', 'Our Gallery'), { mainEntity: { '@id': `${url}#gallery` } }),
      {
        '@type': 'ImageGallery',
        '@id': `${url}#gallery`,
        name: 'Photos and video of The Isle Homes serviced apartment, Enugu',
        url,
        about: { '@id': ids.lodging },
        associatedMedia: items
          .filter((i) => i.type === 'image')
          .map((i) => ({
            '@type': 'ImageObject',
            contentUrl: abs(i.src),
            url: abs(i.src),
            width: i.width,
            height: i.height,
            caption: i.alt,
            name: i.caption,
          })),
      },
      videoObject(videos.tour, pages.gallery.path),
      videoObject(videos.hero, pages.gallery.path),
    ]);
  },
  faq: () =>
    graph(
      webPage('faq', 'FAQPage', crumb('faq', 'FAQs'), {
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }),
    ),
  guide: (key: 'whereToStay' | 'airport', name: string, headline: string) => {
    const p = pages[key];
    const url = abs(p.path);
    return graph([
      ...webPage(key, 'WebPage', crumb(key, name), { mainEntity: { '@id': `${url}#article` } }),
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline,
        description: p.description,
        image: [imageObject(p.image)],
        datePublished: published,
        dateModified: updated[key],
        author: { '@id': ids.organization },
        publisher: { '@id': ids.organization },
        mainEntityOfPage: { '@id': `${url}#webpage` },
        about: [{ '@id': ids.lodging }, { '@type': 'City', name: 'Enugu' }],
        keywords: p.keywords.join(', '),
        inLanguage: 'en-NG',
      },
    ]);
  },
};
