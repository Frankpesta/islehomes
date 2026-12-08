import type { ImageKey } from './media';

export const about = {

  header: {
    label: 'About us',
    title: 'The ultimate retreat at The Isle Homes',
    sub: 'A secure and serene setting in Enugu — our 3-bedroom, stylishly furnished apartment for short-term lets.',
    cta: { href: '/book', label: 'Book with us' },
  },

  wide: { image: 'bedroomRed' as ImageKey, alt: 'Isle Homes bedroom with a padded headboard and red accents' },

  story: {
    lead: "Experience the ultimate retreat at The Isle Homes Serviced Apartment, nestled in a secure and serene setting. We're pleased to offer our 3-bedroom, stylishly furnished apartment for short-term lets, perfect for business or leisure travelers.",
    paragraphs: [
      'Conveniently located just a short drive from Akanu Ibiam International Airport (4 minutes) and the city center (10 minutes), our apartment provides an effortlessly chic escape from the hustle and bustle of urban life.',
      'Ideal for urban singles and couples who work hard and play hard, our location offers easy access to major businesses, leisure attractions, and efficient transportation networks.',
    ],
    stats: [
      { value: 3, caption: 'stylish bedrooms' },
      { value: 4, caption: 'min to the airport' },
      { value: 10, caption: 'min to the city centre' },
    ],
  },

  trio: [
    { image: 'bathroomMirror' as ImageKey, alt: 'Marble en-suite bathroom with an illuminated mirror' },
    { image: 'outdoorLounge' as ImageKey, alt: 'Garden lounge on the lawn' },
    { image: 'kitchenModern' as ImageKey, alt: 'Modern kitchen with dark gloss cabinets' },
  ],

  stays: {
    label: 'Made for every kind of stay',
    title: 'Unwind in a spacious, well-equipped apartment',
    cards: [
      {
        icon: 'home' as const,
        title: 'For extended stays',
        body: 'A large living room and a fully-equipped kitchen — the space and the kit to settle in for weeks, not just nights.',
      },
      {
        icon: 'briefcase' as const,
        title: 'For business travelers',
        body: 'Comprehensive meeting facilities and support services, with fast Wi-Fi and uninterrupted power for the working day.',
      },
    ],
  },

  closing: {
    quote:
      "At The Isle Homes, style meets comfort, and we've thought of everything to make your stay unforgettable.",
    body: 'Enjoy stunning scenic views, relax with a glass of wine, and experience the perfect blend of work and play. Let us be your sanctuary – book with us today!',
    cta: { href: '/book', label: 'Book with us today' },
  },
};
