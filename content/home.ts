import type { ImageKey } from './media';

/** Home page copy. `*word*` in a heading renders that word in italic. */
export const home = {

  hero: {
    label: 'Serviced apartment · Enugu',
    /** How the label is read inside the H1 by screen readers. */
    labelSpoken: 'Serviced apartment in Enugu',
    title: 'Experience *Luxury* Living',
    sub: 'Unparalleled City Villa experience — a three-bedroom serviced apartment four minutes from Akanu Ibiam International Airport.',
    chips: ['3 bedrooms', '24/7 power', 'Concierge'],
    cta: { href: '/book', label: 'Book now' },
    scrollCue: 'Scroll to arrive',
    videoLabel: 'Video tour of the apartment’s living spaces',
  },

  intro: {
    label: 'Welcome to The Isle Homes',
    title: 'Comfort and luxury, above the skyline',
    body: 'Enjoy the ultimate in comfort and luxury at our prestigious serviced apartment, boasting stunning skyline views and top-notch amenities. Perfect for discerning travelers and executives.',
    cta: { href: '/about', label: 'Our story' },
  },

  deck: {
    label: 'This lavish apartment features',
    cards: [
      {
        n: '01',
        image: 'bedroomRed' as ImageKey,
        alt: 'Bedroom with a padded headboard, wall sconces and red accents',
        title: 'Spacious bedrooms with elegant interiors',
        body: 'Three generous bedrooms, each with its own en-suite bathroom, made up for deep, quiet sleep.',
        cta: { href: '/gallery?filter=bedrooms', label: 'See the rooms', primary: false },
      },
      {
        n: '02',
        image: 'kitchenHob' as ImageKey,
        alt: 'Kitchen with a five-burner gas hob, built-in oven and extractor hood',
        title: 'Fully equipped kitchen with modern appliances',
        body: 'Cookware, utensils and modern appliances, ready for a quick breakfast or a long dinner in.',
        cta: { href: '/amenities', label: 'All amenities', primary: false },
      },
      {
        n: '03',
        image: 'livingNavy' as ImageKey,
        alt: 'Living room with a navy sofa, wingback armchairs and a chandelier',
        title: 'Sophisticated living areas with premium furnishings',
        body: 'A large living room made for unwinding, hosting, or a glass of wine as the city lights come on.',
        cta: { href: '/book', label: 'Book your stay', primary: true },
      },
    ],
  },

  services: {
    label: 'Services',
    title: 'Relish the finer things in life',
    sub: 'Exceptional services and amenities, included with every stay.',
    panels: [
      {
        image: 'livingTvWall' as ImageKey,
        alt: 'Living room TV wall with wood-slat panelling',
        title: 'Complimentary Wi-Fi & 24/7 support',
        body: 'Fast broadband throughout the apartment, and a team on hand day and night.',
      },
      {
        image: 'entranceGate' as ImageKey,
        alt: 'Gated entrance of The Isle Apartments',
        title: 'Security',
        body: 'CCTV, secure entry and personnel on duty around the clock.',
      },
      {
        image: 'entrance' as ImageKey,
        alt: 'Entrance hall with tall plants and wood-slat panelling',
        title: 'Concierge services',
        body: 'For a hassle-free stay — from airport pickup to local recommendations.',
      },
      {
        image: 'garden' as ImageKey,
        alt: 'Garden lawn with palms under an open sky',
        title: 'Stunning skyline views',
        body: 'Evenings that end with the city glowing beyond the window.',
      },
    ],
  },

  tour: {
    label: 'Take the tour',
    title: 'Step inside before you arrive',
    caption: 'Walkthrough video',
    videoLabel: 'Walkthrough video of the apartment',
    stats: [
      { value: 4, caption: 'minutes to Akanu Ibiam International Airport' },
      { value: 10, caption: 'minutes to the city centre' },
      { value: 24, caption: 'hour power, support and security' },
    ],
  },

  cta: {
    label: 'Your sanctuary in Enugu',
    title: 'Book now and indulge in a truly unforgettable experience',
    button: { href: '/book', label: 'Check availability' },
  },
};
