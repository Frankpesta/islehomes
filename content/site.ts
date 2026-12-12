/**
 * Site-wide facts: name, navigation, contact details, footer.
 * Empty strings are "not supplied yet" and render as <Tbd/>.
 */
export const site = {
  name: 'The Isle Homes',
  shortName: 'The Isle Homes',
  legalName: 'The Isle Homes Serviced Apartment',
  tagline: 'Serviced apartment · Enugu',
  /** Canonical origin (the apex domain redirects here). Feeds canonicals, sitemap, robots, OG and JSON-LD. */
  url: 'https://www.theislehomes.com',
  city: 'Enugu',
  country: 'Nigeria',
  /**
   * Logo files (public/brand), all generated from main-logo.jpeg by `pnpm brand`; see docs/BRAND.md.
   * `mark` (house + waves, reverse colours) shows in the nav, on the page-transition curtain and on share
   * cards; `loaderLogo` (the full logo, reverse colours) on the loading screen. Both sit on lagoon.
   */
  brand: {
    mark: '/brand/isle-homes-mark-reverse.png',
    markWidth: 528,
    markHeight: 275,
    loaderLogo: '/brand/isle-homes-logo-reverse.png',
    loaderLogoWidth: 798,
    loaderLogoHeight: 512,
    logo: '/brand/isle-homes-logo.png',
    logoWidth: 512,
    logoHeight: 512,
  },

  /** Official profiles, for structured data (sameAs) and the footer. Add URLs once they exist. */
  social: [{ name: 'Instagram', url: 'https://www.instagram.com/theislehomes/' }] as { name: string; url: string }[],
  /** Instagram profile: contact-page card and footer. */
  instagram: { handle: '@theislehomes', url: 'https://www.instagram.com/theislehomes/' },


  contact: {
    /** International format (0903 080 7732 locally), so tel: links and structured data work from abroad too. */
    phone: '+234 903 080 7732' as string,
    email: 'info@theislehomes.com' as string,
    /** Digits only with country code. Drives the contact-page link and the floating WhatsApp button. */
    whatsapp: '2349030807732' as string,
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
    instagramLabel: 'Instagram',
    location: 'Enugu, Nigeria',
    rights: 'The Isle Homes. All rights reserved.',
  },

  /** Floating WhatsApp button (every page). `message` pre-fills the chat. */
  whatsappWidget: {
    label: 'Chat with us on WhatsApp',
    short: 'Chat with us',
    message: "Hello, I'd like to enquire about a stay at The Isle Homes.",
  },

  tbdLabel: 'To be added',
  skipLink: 'Skip to content',
} as const;

export type NavItem = (typeof site.nav)[number];
