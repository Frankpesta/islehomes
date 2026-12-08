/**
 * SEO content: page titles/descriptions, the keyword map, FAQs and the two guide pages.
 *
 * Rules (CLAUDE.md): every statement below is derived from the client's own copy in docs/CONTENT.md
 * or is general, verifiable knowledge about Enugu. No prices, reviews, ratings or distances other than
 * the client's (4 min to the airport, 10 min to the city centre). New visible copy is marked as
 * "SEO draft" in docs/CONTENT.md for client review.
 */
import type { ImageKey } from './media';

/** Bump when a page's content meaningfully changes: feeds sitemap <lastmod> and Article dates. */
export const updated = {
  home: '2026-12-07',
  about: '2026-12-07',
  gallery: '2026-12-07',
  amenities: '2026-12-07',
  contact: '2026-12-07',
  book: '2026-12-07',
  faq: '2026-12-07',
  whereToStay: '2026-12-07',
  airport: '2026-12-07',
} as const;

export const published = '2026-12-07';

/**
 * Keyword map: one primary intent per page so pages don't compete with each other.
 * Titles stay ≤ 60 characters where possible; descriptions 150–160.
 */
export const pages = {
  home: {
    path: '/',
    title: 'Luxury Serviced Apartment in Enugu · The Isle Homes',
    description:
      'The Isle Homes is a luxury 3-bedroom serviced apartment in Enugu, 4 minutes from Akanu Ibiam Airport. 24/7 power, free Wi-Fi, security and concierge.',
    keywords: ['serviced apartment Enugu', 'luxury apartment Enugu', 'shortlet apartment Enugu', '3 bedroom shortlet Enugu'],
    image: 'livingNavy' as ImageKey,
  },
  about: {
    path: '/about',
    title: 'About The Isle Homes · 3-Bedroom Shortlet in Enugu',
    description:
      'A stylish, secure 3-bedroom serviced apartment in Enugu for business and leisure travellers: 4 minutes from Akanu Ibiam Airport and 10 from the city centre.',
    keywords: ['furnished apartment Enugu', 'short let Enugu', 'apartment for business travellers Enugu'],
    image: 'bedroomRed' as ImageKey,
  },
  gallery: {
    path: '/gallery',
    title: 'Photos of Our Serviced Apartment in Enugu · Isle Homes',
    description:
      'See photos and video of The Isle Homes Enugu: three bedrooms with en-suite bathrooms, a fully equipped kitchen, living spaces, outdoor lounge and garden.',
    keywords: ['Enugu apartment photos', 'shortlet Enugu pictures'],
    image: 'entrance' as ImageKey,
  },
  amenities: {
    path: '/amenities',
    title: 'Amenities: 24/7 Power, Wi-Fi & Security · Isle Homes Enugu',
    description:
      'Smart TVs, a fully equipped kitchen, free Wi-Fi, 24/7 power, en-suite bathrooms, CCTV security, airport pickup, a garden and intercom at The Isle Homes Enugu.',
    keywords: ['apartment with 24/7 power Enugu', 'shortlet with wifi Enugu', 'secure apartment Enugu'],
    image: 'kitchenHob' as ImageKey,
  },
  contact: {
    path: '/contact',
    title: 'Contact The Isle Homes · Serviced Apartment in Enugu',
    description:
      'Contact The Isle Homes serviced apartment in Enugu, near Akanu Ibiam International Airport, about bookings, corporate stays or airport pickup. We reply promptly.',
    keywords: ['Isle Homes Enugu contact', 'Isle Homes Enugu address'],
    image: 'entranceGate' as ImageKey,
  },
  book: {
    path: '/book',
    title: 'Book a Shortlet Apartment in Enugu · The Isle Homes',
    description:
      'Request your stay at The Isle Homes, a serviced 3-bedroom shortlet apartment in Enugu. Choose your dates and guests; we confirm availability and rate by email.',
    keywords: ['book apartment Enugu', 'shortlet booking Enugu'],
    image: 'bedroomGreenBed' as ImageKey,
  },
  faq: {
    path: '/faq',
    title: 'FAQs: Staying at The Isle Homes Serviced Apartment, Enugu',
    description:
      'Answers about staying at The Isle Homes in Enugu: distance to Akanu Ibiam Airport, airport pickup, 24/7 power, Wi-Fi, security, bedrooms, long stays and booking.',
    keywords: ['Isle Homes Enugu FAQ', 'shortlet Enugu questions'],
    image: 'livingTvWall' as ImageKey,
  },
  whereToStay: {
    path: '/where-to-stay-in-enugu',
    title: 'Where to Stay in Enugu: Serviced Apartments & Shortlets',
    description:
      'Visiting Enugu for business or leisure? How to choose between a hotel and a serviced apartment, what to look for in a shortlet, and where The Isle Homes fits in.',
    keywords: ['where to stay in Enugu', 'apartments in Enugu', 'accommodation in Enugu', 'shortlet in Enugu', 'Enugu hotels alternative'],
    image: 'gardenWalkway' as ImageKey,
  },
  airport: {
    path: '/apartment-near-enugu-airport',
    title: 'Apartment Near Akanu Ibiam Airport, Enugu · Isle Homes',
    description:
      'Need somewhere to stay near Akanu Ibiam International Airport? The Isle Homes is a 3-bedroom serviced apartment 4 minutes away, with airport pickup on demand.',
    keywords: ['apartment near Enugu airport', 'hotels near Akanu Ibiam airport', 'stay near Enugu airport', 'airport shortlet Enugu'],
    image: 'entranceGate' as ImageKey,
  },
} as const;

export type PageKey = keyof typeof pages;

/** Questions guests actually ask; every answer restates the client's own facts. */
export const faqs: { q: string; a: string; links?: { href: string; label: string }[] }[] = [
  {
    q: 'Where is The Isle Homes serviced apartment in Enugu?',
    a: 'The Isle Homes is in a secure and serene setting in Enugu, about 4 minutes from Akanu Ibiam International Airport and 10 minutes from the city centre.',
    links: [{ href: '/contact', label: 'Map and contact details' }],
  },
  {
    q: 'How far is The Isle Homes from Akanu Ibiam International Airport?',
    a: 'About 4 minutes by car. Airport pickup is available on demand for an extra fee — just tick the option when you request your booking.',
    links: [{ href: '/apartment-near-enugu-airport', label: 'Staying near Enugu airport' }],
  },
  {
    q: 'Do you offer airport pickup?',
    a: 'Yes. Airport pickup from Akanu Ibiam International Airport is available upon request for an additional fee. Add your flight number and arrival time to your booking request.',
  },
  {
    q: 'How many bedrooms does the apartment have?',
    a: 'Three stylishly furnished bedrooms, each with its own private en-suite bathroom with modern fixtures, towels and toiletries, plus a large living room and a fully equipped kitchen.',
    links: [{ href: '/gallery', label: 'See the photos' }],
  },
  {
    q: 'Is there constant electricity at The Isle Homes?',
    a: 'Yes. The apartment has a 24/7 power supply, so your appliances and devices are always powered and ready to use.',
  },
  {
    q: 'Is Wi-Fi included?',
    a: 'Yes. Fast, reliable complimentary wireless broadband internet is available throughout the apartment and public areas.',
  },
  {
    q: 'Is the apartment secure?',
    a: 'Security is part of every stay: CCTV cameras, secure entry systems and personnel on duty 24/7.',
  },
  {
    q: 'Is The Isle Homes suitable for business travellers?',
    a: 'Yes. Business travellers appreciate the comprehensive meeting facilities and support services, together with fast Wi-Fi and uninterrupted power for the working day.',
    links: [{ href: '/about', label: 'About the apartment' }],
  },
  {
    q: 'Can I stay for several weeks?',
    a: 'Yes. With a large living room and a fully equipped kitchen, the apartment is perfect for extended stays. Booking requests of up to 90 nights can be made online; contact us for longer stays.',
  },
  {
    q: 'Can I cook in the apartment?',
    a: 'Yes. The fully equipped kitchen has modern appliances, cookware and utensils for a hassle-free culinary experience.',
  },
  {
    q: 'What amenities are included?',
    a: 'Smart TVs, a fully equipped kitchen, complimentary wireless broadband, 24/7 power supply, en-suite bathrooms, security, an outdoor garden and an intercom telephone. Airport pickup is available on demand for an extra fee.',
    links: [{ href: '/amenities', label: 'All amenities' }],
  },
  {
    q: 'How do I book, and do I pay online?',
    a: 'Send a booking request with your dates and number of guests. Our team confirms availability and your rate by email, usually the same day. No payment is taken on the booking form.',
    links: [{ href: '/book', label: 'Request a booking' }],
  },
];

/** The four FAQs shown on the Home page (the full list lives on /faq). */
export const homeFaqIndexes = [1, 3, 4, 11];

export const faqPage = {
  label: 'Questions',
  title: 'Frequently asked questions',
  sub: 'Everything guests usually ask before staying at The Isle Homes in Enugu.',
  homeLabel: 'Good to know',
  homeTitle: 'Before you stay',
  homeAll: 'All questions',
  more: 'Still have a question?',
  moreBody: 'Send us a message and we will respond promptly.',
  moreCta: { href: '/contact', label: 'Contact us' },
};

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  image?: ImageKey;
  links?: { href: string; label: string }[];
};

export type Guide = {
  key: 'whereToStay' | 'airport';
  label: string;
  title: string;
  sub: string;
  hero: ImageKey;
  facts: { label: string; value: string }[];
  sections: GuideSection[];
  faqIndexes: number[];
  cta: { title: string; button: { href: string; label: string } };
};

const facts = [
  { label: 'Bedrooms', value: '3, each with an en-suite bathroom' },
  { label: 'To Akanu Ibiam Airport', value: 'About 4 minutes' },
  { label: 'To Enugu city centre', value: 'About 10 minutes' },
  { label: 'Power', value: '24/7 supply' },
  { label: 'Internet', value: 'Complimentary Wi-Fi' },
  { label: 'Security', value: 'CCTV, secure entry, 24/7 personnel' },
];

export const guides: Record<Guide['key'], Guide> = {
  whereToStay: {
    key: 'whereToStay',
    label: 'Enugu travel guide',
    title: 'Where to stay in Enugu',
    sub: 'A practical guide to choosing accommodation in Enugu — hotel or serviced apartment — and what to look for before you book.',
    hero: 'gardenWalkway',
    facts,
    sections: [
      {
        heading: 'Visiting Enugu',
        paragraphs: [
          'Enugu, the capital of Enugu State in south-east Nigeria and long known as the Coal City, draws business travellers, families visiting home and leisure guests all year round. Most visitors fly into Akanu Ibiam International Airport, so where you stay shapes how easy your arrival and your days in the city will be.',
          'Accommodation in Enugu ranges from hotels to shortlet and serviced apartments. Which suits you best depends on how long you are staying, how many of you are travelling and how much space and privacy you want.',
        ],
      },
      {
        heading: 'Hotel or serviced apartment?',
        paragraphs: [
          'A hotel room works well for a night or two on your own. For longer trips, groups and families, a serviced apartment usually gives you more: separate bedrooms, a living room to relax or meet in, and a kitchen so you are not eating out for every meal — with services such as security and support still taken care of.',
        ],
        bullets: [
          'More space: a full apartment rather than a single room.',
          'A kitchen of your own for breakfasts, late dinners and special diets.',
          'Privacy for families, colleagues travelling together and couples.',
          'Better value on extended stays, when the extra space really counts.',
        ],
        image: 'livingNavy',
      },
      {
        heading: 'What to check before you book a shortlet in Enugu',
        paragraphs: [
          'Not every shortlet is equal. Before you book, ask about the things that make or break a stay in any Nigerian city:',
        ],
        bullets: [
          'Power: is there a 24/7 supply, or only certain hours?',
          'Internet: is Wi-Fi included, and does it reach every room?',
          'Security: CCTV, controlled entry and staff on duty around the clock.',
          'Location: how long is the drive from the airport and to the places you need to be?',
          'Transport: can the host arrange airport pickup?',
          'Space: enough bedrooms and bathrooms for everyone travelling.',
        ],
      },
      {
        heading: 'Staying at The Isle Homes',
        paragraphs: [
          'The Isle Homes is a stylishly furnished three-bedroom serviced apartment for short-term lets, nestled in a secure and serene setting in Enugu. It sits about 4 minutes from Akanu Ibiam International Airport and 10 minutes from the city centre, with easy access to major businesses, leisure attractions and efficient transport networks.',
          'Every bedroom has its own en-suite bathroom. A large living room and a fully equipped kitchen make it ideal for extended stays, and business travellers have meeting facilities and support services on hand. Power is 24/7, Wi-Fi is complimentary, and security includes CCTV, secure entry and personnel on duty day and night.',
        ],
        image: 'bedroomRed',
        links: [
          { href: '/gallery', label: 'See the apartment' },
          { href: '/amenities', label: 'All nine amenities' },
        ],
      },
      {
        heading: 'Who it suits',
        paragraphs: ['The Isle Homes is designed for discerning travellers who want the comfort of a private home with hotel-style peace of mind:'],
        bullets: [
          'Executives and business travellers who need reliable power, Wi-Fi and a place to meet.',
          'Families and groups who want three bedrooms under one roof.',
          'Urban singles and couples who work hard and play hard.',
          'Guests on longer stays who want a kitchen and a proper living room.',
        ],
      },
    ],
    faqIndexes: [0, 3, 4, 8],
    cta: { title: 'Ready to stay in Enugu?', button: { href: '/book', label: 'Check availability' } },
  },

  airport: {
    key: 'airport',
    label: 'Near Akanu Ibiam International Airport',
    title: 'A serviced apartment 4 minutes from Enugu airport',
    sub: 'Landing late, leaving early, or simply want a short transfer? The Isle Homes is about 4 minutes from Akanu Ibiam International Airport.',
    hero: 'entranceGate',
    facts,
    sections: [
      {
        heading: 'Why stay near Akanu Ibiam International Airport',
        paragraphs: [
          'Akanu Ibiam International Airport is the main gateway to Enugu. Staying close to it means a short transfer at both ends of your trip — useful after a long flight, before an early departure, or when your visit is a quick business trip.',
          'At The Isle Homes you are about 4 minutes from the airport and still only around 10 minutes from Enugu city centre, so you are well placed for meetings in town as well as for your flight.',
        ],
      },
      {
        heading: 'Airport pickup on demand',
        paragraphs: [
          'Let us take care of your airport transportation needs. Pickup from Akanu Ibiam International Airport is available upon request for an additional fee. Tick “Airport pickup” on the booking form and add your flight number and arrival time; we confirm the details with your booking.',
        ],
        image: 'gardenWalkway',
        links: [{ href: '/book', label: 'Request a booking with pickup' }],
      },
      {
        heading: 'More than an airport hotel room',
        paragraphs: [
          'Instead of a single hotel room, you have a full three-bedroom apartment: every bedroom with an en-suite bathroom, a large living room, a fully equipped kitchen and an outdoor garden. Smart TVs, complimentary Wi-Fi and 24/7 power come as standard, and security includes CCTV, secure entry and 24/7 personnel.',
        ],
        bullets: [
          'Three bedrooms, each with a private en-suite bathroom.',
          'Fully equipped kitchen with modern appliances.',
          'Meeting facilities and support services for business travellers.',
          'Concierge services for a hassle-free stay.',
        ],
        image: 'kitchenHob',
        links: [{ href: '/amenities', label: 'See every amenity' }],
      },
      {
        heading: 'Good for business trips and stopovers',
        paragraphs: [
          'Executives and business travellers choose The Isle Homes for its location between the airport and the city, uninterrupted power and fast Wi-Fi for the working day, and a living room big enough to host a meeting. For leisure guests it is a calm, secure base to rest after travelling — with stunning views and a glass of wine as the city lights come on.',
        ],
      },
    ],
    faqIndexes: [1, 2, 7, 11],
    cta: { title: 'Arriving at Akanu Ibiam soon?', button: { href: '/book', label: 'Book your stay' } },
  },
};

/** Shared labels for guide pages. */
export const guideUi = {
  factsTitle: 'At a glance',
  faqTitle: 'Questions about this',
  relatedTitle: 'Keep reading',
  home: 'Home',
  updatedLabel: 'Updated',
};
