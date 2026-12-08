import { images, videos, type ImageKey, type VideoKey } from './media';

export type GalleryCategory = 'living' | 'bedrooms' | 'kitchen' | 'outdoor' | 'video';
export type GalleryFilter = 'all' | GalleryCategory;

export type GalleryItem = {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  /** Short visible label. */
  caption: string;
  /** Full description for screen readers and image search. */
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
};

const image = (id: string, key: ImageKey, category: GalleryCategory, caption?: string): GalleryItem => {
  const { src, width, height, alt, caption: c } = images[key];
  return { id, type: 'image', category, src, width, height, alt, caption: caption ?? c };
};

const video = (id: string, key: VideoKey, caption: string): GalleryItem => {
  const { src, poster, width, height, description } = videos[key];
  return { id, type: 'video', category: 'video', src, poster, width, height, caption, alt: description };
};

export const galleryItems: GalleryItem[] = [
  image('spacious-living-room', 'livingWide', 'living'),
  image('master-bedroom', 'bedroomMaster', 'bedrooms'),
  image('garden-lounge', 'outdoorLounge', 'outdoor'),
  image('fully-equipped-kitchen', 'kitchenWide', 'kitchen'),
  video('walkthrough', 'tour', 'Apartment walkthrough'),
  image('living-room-with-navy-sofa', 'livingNavy', 'living'),
  image('bedroom-with-red-accents', 'bedroomRed', 'bedrooms'),
  image('garden-lawn-with-palms', 'garden', 'outdoor'),
  image('living-room-with-smart-tv', 'livingTv', 'living'),
  image('en-suite-with-illuminated-mirror', 'bathroomMirror', 'bedrooms'),
  image('modern-kitchen', 'kitchenModern', 'kitchen'),
  image('bedroom-with-en-suite', 'bedroomEnSuite', 'bedrooms'),
  image('garden-walkway-with-planters', 'gardenWalkway', 'outdoor'),
  image('entrance-hall-with-plants', 'entrance', 'living'),
  image('glass-walled-en-suite', 'bathroomGlass', 'bedrooms'),
  image('building-entrance', 'entranceGate', 'outdoor'),
  image('kitchen-gas-hob-and-oven', 'kitchenHob', 'kitchen'),
  image('bedroom-with-green-accents', 'bedroomGreenBed', 'bedrooms'),
  image('living-room', 'livingRoom', 'living'),
  image('building-exterior', 'exterior', 'outdoor'),
  image('green-bedroom', 'bedroomGreen', 'bedrooms'),
  image('marble-staircase', 'staircase', 'living'),
  image('kitchen', 'kitchen', 'kitchen'),
  image('double-bedroom', 'bedroomDouble', 'bedrooms'),
  image('living-room-tv-wall', 'livingTvWall', 'living'),
  image('marble-bathroom', 'bathroomMarble', 'bedrooms'),
  image('covered-courtyard', 'courtyard', 'outdoor'),
  image('hallway', 'hallway', 'living'),
  image('bedroom-with-tv-and-desk', 'bedroomDesk', 'bedrooms'),
  image('kitchen-sink', 'kitchenSink', 'kitchen'),
  image('bedroom-wall-lights', 'bedroomLamps', 'bedrooms'),
  image('building-facade', 'facade', 'outdoor'),
  image('en-suite-bathroom', 'bathroom', 'bedrooms'),
  image('bedroom-and-en-suite', 'bedroomGlass', 'bedrooms'),
  image('bedroom-headboard', 'bedroomDetail', 'bedrooms'),
];

export const galleryFilters: { key: GalleryFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'living', label: 'Living' },
  { key: 'bedrooms', label: 'Bedrooms' },
  { key: 'kitchen', label: 'Kitchen' },
  { key: 'outdoor', label: 'Outdoor' },
  { key: 'video', label: 'Video' },
];

/**
 * The 12 photos of the gallery intro: they fly through the 3D tunnel on desktop (the first 6 on lite
 * devices); on mobile they slide past in two rows (the first 6, then the rest).
 */
export const tunnelImages: ImageKey[] = [
  'livingWide',
  'bedroomMaster',
  'outdoorLounge',
  'kitchenWide',
  'livingNavy',
  'bathroomGlass',
  'facade',
  'bedroomRed',
  'gardenWalkway',
  'livingRoom',
  'kitchenHob',
  'bedroomEnSuite',
];

export const gallery = {
  title: 'Our Gallery',
  sub: 'Scroll to walk through the apartment',
  filterLabel: 'Filter gallery',
  intro:
    'Photos and video of The Isle Homes serviced apartment in Enugu: the bedrooms and en-suite bathrooms, the fully equipped kitchen, the living spaces, the outdoor lounge and the garden.',
  lightbox: { label: 'Gallery viewer', close: 'Close', prev: 'Previous', next: 'Next' },
  openLabel: 'Open',
  playLabel: 'Play video',
  emptyLabel: 'Nothing in this category yet.',
};
