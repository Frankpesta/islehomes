import type { ImageKey } from './media';

export type AmenityIcon = 'tv' | 'pot' | 'wifi' | 'bolt' | 'bath' | 'shield' | 'plane' | 'leaf' | 'phone';

export type Amenity = {
  /** Full name, used in the list and JSON-LD. */
  title: string;
  /** Shorter label for the ring card and its copy column. */
  short: string;
  icon: AmenityIcon;
  image: ImageKey;
  description: string;
  extraFee?: boolean;
};

/** The nine amenities, in the client's order. */
export const amenityItems: Amenity[] = [
  {
    title: 'Smart TVs',
    short: 'Smart TVs',
    icon: 'tv',
    image: 'livingTvWall',
    description:
      'Stay entertained and connected with our state-of-the-art Smart TVs, offering a wide range of channels and streaming services for your viewing pleasure.',
  },
  {
    title: 'Fully Equipped Kitchen',
    short: 'Fully Equipped Kitchen',
    icon: 'pot',
    image: 'kitchenModern',
    description:
      'Prepare your favorite meals in the comfort of your own apartment with our fully equipped kitchens, featuring modern appliances, cookware, and utensils for a hassle-free culinary experience.',
  },
  {
    title: 'Complimentary Wireless Broadband Internet Access',
    short: 'Complimentary Wireless Broadband',
    icon: 'wifi',
    image: 'livingNavy',
    description:
      'Stay connected and productive with our fast and reliable complimentary wireless broadband internet access, available throughout the apartment and public areas.',
  },
  {
    title: '24/7 Power Supply',
    short: '24/7 Power Supply',
    icon: 'bolt',
    image: 'staircase',
    description:
      'Enjoy uninterrupted comfort and productivity with our 24/7 power supply, ensuring that your appliances and devices are always powered up and ready to use.',
  },
  {
    title: 'En-Suite Bathrooms',
    short: 'En-Suite Bathrooms',
    icon: 'bath',
    image: 'bathroomMirror',
    description:
      'Indulge in the luxury of your own private en-suite bathroom, complete with modern fixtures, towels, and toiletries for a relaxing and rejuvenating experience.',
  },
  {
    title: 'Security',
    short: 'Security',
    icon: 'shield',
    image: 'entranceGate',
    description:
      'Feel safe and secure with our robust security measures, including CCTV cameras, secure entry systems, and 24/7 personnel to ensure your peace of mind.',
  },
  {
    title: 'Airport Pickup on Demand',
    short: 'Airport Pickup on Demand',
    icon: 'plane',
    image: 'gardenWalkway',
    extraFee: true,
    description:
      'Let us take care of your airport transportation needs with our convenient pickup service, available upon request for an additional fee.',
  },
  {
    title: 'Outdoor Garden',
    short: 'Outdoor Garden',
    icon: 'leaf',
    image: 'garden',
    description:
      'Unwind and breathe in some fresh air in our beautifully maintained outdoor garden, perfect for a relaxing stroll or a moment of tranquility.',
  },
  {
    title: 'Intercom Telephone',
    short: 'Intercom Telephone',
    icon: 'phone',
    image: 'bedroomGreenBed',
    description:
      'Stay connected with our friendly staff with our convenient intercom telephone system, available in every apartment for your communication needs.',
  },
];

export const amenities = {
  header: {
    label: 'Amenities',
    title: 'Everything you need, thoughtfully included',
    sub: 'Nine comforts that make The Isle Homes feel like your own place — from smart TVs to 24/7 power.',
  },
  ringLabel: 'Nine amenities, one turn of the ring',
  listTitle: 'All amenities at a glance',
  feeBadge: 'Extra fee',
  items: amenityItems,
};
