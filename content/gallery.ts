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
  image('fully-equipped-kitchen', 'kitchenWide', 'kitchen'),
  video('walkthrough', 'tour', 'Apartment walkthrough'),
  image('outdoor-lounge', 'outdoorLounge', 'outdoor'),
  image('living-room-with-smart-tv', 'livingTv', 'living'),
  image('bedroom-with-en-suite', 'bedroomEnSuite', 'bedrooms'),
  image('glass-walled-en-suite', 'bathroomGlass', 'bedrooms'),
  image('building-exterior', 'exterior', 'outdoor'),
  image('kitchen', 'kitchen', 'kitchen'),
  image('green-bedroom', 'bedroomGreen', 'bedrooms'),
  image('living-room', 'livingRoom', 'living'),
  image('covered-courtyard', 'courtyard', 'outdoor'),
  image('double-bedroom', 'bedroomDouble', 'bedrooms'),
  image('marble-bathroom', 'bathroomMarble', 'bedrooms'),
  image('hallway', 'hallway', 'living'),
  image('outdoor-lounge-with-tv', 'outdoorTv', 'outdoor'),
  image('bedroom-with-tv-and-desk', 'bedroomDesk', 'bedrooms'),
  image('bedroom-wall-lights', 'bedroomLamps', 'bedrooms'),
  image('building-facade', 'facade', 'outdoor'),
  image('en-suite-bathroom', 'bathroom', 'bedrooms'),
  image('bedroom-and-en-suite', 'bedroomGlass', 'bedrooms'),
  image('garden-walkway', 'garden', 'outdoor'),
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

/** The 12 photos that fly through the 3D tunnel (the first 6 on mobile / lite devices). */
export const tunnelImages: ImageKey[] = [
  'livingWide',
  'bedroomMaster',
  'kitchenWide',
  'outdoorLounge',
  'livingTv',
  'bathroomGlass',
  'facade',
  'bedroomGreen',
  'courtyard',
  'livingRoom',
  'exterior',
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
