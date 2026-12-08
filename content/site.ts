/**
 * Site-wide facts: name, navigation, contact details, footer.
 * Empty strings are "not supplied yet" and render as <Tbd/>.
 */
export const site = {
  name: 'The Isle Homes',
  shortName: 'Isle Homes',
  legalName: 'The Isle Homes Serviced Apartment',
  tagline: 'Serviced apartment · Enugu',
  city: 'Enugu',
  country: 'Nigeria',
  /**
   * Logo files (public/brand). Swap the files for the client's logo; see docs/BRAND.md.
   * The mark shows on the loading screen, in the nav and on the page-transition curtain.
   */
  brand: {
    mark: '/brand/isle-homes-logo-mark.svg',
    markWidth: 40,
    markHeight: 40,
    logo: '/brand/isle-homes-logo.png',
    logoWidth: 512,
    logoHeight: 512,
  },

  /** Official profiles, for structured data (sameAs) and the footer. Add URLs once they exist. */
  social: [] as { name: string; url: string }[],


  contact: {
    phone: '' as string, // TBD, e.g. '+234 800 000 0000'
    email: '' as string, // TBD
    whatsapp: '' as string, // TBD: digits only with country code, e.g. '2348000000000'. The WhatsApp link shows once set.
    address: '1 Ibusa Avenue, Independence Layout' as string,
    addressNote: 'Enugu, near Akanu Ibiam International Airport',
    mapFallbackQuery: 'Akanu Ibiam International Airport, Enugu',
  },

  /** For JSON-LD; confirm with the client. Leave empty until known. */
  geo: { latitude: '' as string, longitude: '' as string },
  checkinTime: '' as string, // TBD, e.g. '14:00'
  checkoutTime: '' as string, // TBD, e.g. '12:00'

  nav: [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About us' },
    { href: '/gallery', label: 'Our Gallery' },
    { href: '/amenities', label: 'Amenities' },
    { href: '/contact', label: 'Contact us' },
  ],
  bookCta: { href: '/book', label: 'Book now' },

  menuFootnote: 'The Isle Homes Serviced Apartment · Enugu',

  loader: { word: 'Isle Homes', place: 'Enugu' },

  footer: {
    wordmark: 'Isle Homes',
    title: 'The Isle Homes Serviced Apartment',
    blurb:
      'A secure, serene 3-bedroom retreat in Enugu — 4 minutes from Akanu Ibiam International Airport and 10 minutes from the city centre.',
    exploreLabel: 'Explore',
    guidesLabel: 'Guides',
    guides: [
      { href: '/where-to-stay-in-enugu', label: 'Where to stay in Enugu' },
      { href: '/apartment-near-enugu-airport', label: 'Apartment near Enugu airport' },
      { href: '/faq', label: 'FAQs' },
    ],
    reachLabel: 'Reach us',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    location: 'Enugu, Nigeria',
    rights: 'The Isle Homes. All rights reserved.',
  },

  tbdLabel: 'To be added',
  skipLink: 'Skip to content',
} as const;

export type NavItem = (typeof site.nav)[number];
