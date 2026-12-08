/**
 * Every image and video the site uses: file, intrinsic size (so layouts never shift), a short caption
 * and a descriptive alt text. These also feed the image/video sitemaps, ImageObject/VideoObject
 * structured data and the Open Graph cards, so describe what is really in the picture.
 *
 * FILE NAMES ARE SEO: keep the `isle-homes-enugu-<what-it-shows>` pattern. Google Images uses the
 * file name, alt text, caption and surrounding text to understand a photo.
 *
 * These are the property's own photos and video (1080 px WebP photos, a 1280×720 MP4 film). When a
 * photo is swapped, update width/height and rewrite the alt/caption to describe the new picture.
 */
export type MediaImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** CSS object-position for tight crops (e.g. a portrait photo in a wide banner). Defaults to the centre. */
  focus?: string;
};
export type MediaVideo = {
  src: string;
  poster: string;
  width: number;
  height: number;
  title: string;
  description: string;
  /** Seconds. */
  duration: number;
  /** YYYY-MM-DD the video was published on the site. */
  published: string;
};

const SUFFIX = 'at The Isle Homes serviced apartment in Enugu';

const img = (file: string, width: number, height: number, caption: string, alt?: string, focus?: string): MediaImage => ({
  src: `/media/isle-homes-enugu-${file}.webp`,
  width,
  height,
  caption,
  alt: alt ?? `${caption} ${SUFFIX}`,
  ...(focus ? { focus } : {}),
});

export const images = {
  // Living spaces
  livingTv: img('living-room-with-smart-tv', 1080, 1080, 'Living room with smart TV', 'Living room with a wall-mounted smart TV, armchairs and a marble coffee table ' + SUFFIX),
  livingRoom: img('living-room', 1080, 1080, 'Living room', 'Living room with a chandelier, sofas, armchairs and a glass coffee table ' + SUFFIX),
  livingWide: img('spacious-living-room', 1080, 720, 'Spacious living room', 'Spacious living room with a chandelier, sofas and artwork ' + SUFFIX),
  livingNavy: img('living-room-with-navy-sofa', 720, 1280, 'Living room', 'Living room with a navy sofa, wingback armchairs, a chandelier and a round marble coffee table ' + SUFFIX),
  livingTvWall: img('living-room-tv-wall', 960, 1280, 'Living room TV wall', 'Wall-mounted TV on a floating gloss console beside wood-slat panelling ' + SUFFIX),
  hallway: img('hallway-mirror-console', 1080, 720, 'Hallway', 'Hallway with a mirrored console, wood-slat wall panelling and plants ' + SUFFIX),
  entrance: img('entrance-hall-with-plants', 720, 1280, 'Entrance hall', 'Entrance hall with wood-slat panelling, tall potted plants and a view through to the living room ' + SUFFIX),
  staircase: img('marble-staircase', 720, 1280, 'Marble staircase', 'Marble staircase with a wrought-iron balustrade and warm step lights ' + SUFFIX),
  // Bedrooms
  bedroomMaster: img('master-bedroom', 1080, 1080, 'Master bedroom', 'Master bedroom with a padded headboard, wall lights and floor-length curtains ' + SUFFIX),
  bedroomDetail: img('bedroom-headboard', 1080, 1080, 'Bedroom', 'Bed with crisp white linen, red cushions and a padded headboard ' + SUFFIX),
  bedroomLamps: img('bedroom-wall-lights', 1080, 1080, 'Bedroom', 'Double bed framed by a padded headboard and warm wall lights ' + SUFFIX),
  bedroomGreen: img('green-bedroom', 1080, 1080, 'Bedroom', 'Bedroom with green accents, a padded headboard and floor-length curtains ' + SUFFIX),
  bedroomEnSuite: img('bedroom-with-en-suite', 1080, 1080, 'Bedroom with en-suite', 'Bedroom with a padded headboard and a glass window into the en-suite bathroom ' + SUFFIX),
  bedroomDouble: img('double-bedroom', 1080, 720, 'Double bedroom', 'Double bedroom with a padded headboard, red throw and floor-length curtains ' + SUFFIX),
  bedroomDesk: img('bedroom-with-tv-and-desk', 1080, 720, 'Bedroom with TV and desk', 'Bedroom with a TV, a work desk and green accents ' + SUFFIX),
  bedroomGlass: img('bedroom-and-en-suite', 1080, 720, 'Bedroom and en-suite', 'Bedroom with a padded headboard beside the glass-walled en-suite bathroom ' + SUFFIX),
  bedroomRed: img('bedroom-with-red-accents', 1071, 1280, 'Bedroom', 'Bedroom with a padded headboard, wall sconces, red cushions and throw and an upholstered bench ' + SUFFIX, '50% 72%'),
  bedroomGreenBed: img('bedroom-with-green-accents', 720, 1280, 'Bedroom', 'Bedroom with green cushions and throw, a padded headboard and an upholstered bench ' + SUFFIX),
  // Bathrooms
  bathroomGlass: img('glass-walled-en-suite', 1080, 720, 'En-suite bathroom', 'Glass-walled en-suite bathroom with marble tiles ' + SUFFIX),
  bathroomMarble: img('marble-bathroom', 1080, 1080, 'Marble bathroom', 'Marble-tiled bathroom with a round mirror, vessel basin and water heater ' + SUFFIX),
  bathroomMirror: img('en-suite-with-illuminated-mirror', 725, 1280, 'En-suite bathroom', 'Marble en-suite bathroom with an illuminated round mirror, vessel basin and wooden vanity ' + SUFFIX),
  bathroom: img('en-suite-bathroom', 1080, 1080, 'En-suite bathroom', 'Private en-suite bathroom with marble tiles, a wooden vanity and modern fixtures ' + SUFFIX),
  // Kitchen
  kitchen: img('kitchen', 1080, 1080, 'Kitchen', 'Modern kitchen with gloss cabinets, a gas hob and built-in oven ' + SUFFIX),
  kitchenWide: img('fully-equipped-kitchen', 1080, 720, 'Fully equipped kitchen', 'Fully equipped kitchen with a built-in oven, microwave, gas hob and extractor hood ' + SUFFIX),
  kitchenModern: img('modern-kitchen', 594, 1048, 'Kitchen', 'Kitchen with dark gloss cabinets, a built-in oven, gas hob and a tall fridge-freezer ' + SUFFIX),
  kitchenHob: img('kitchen-gas-hob-and-oven', 944, 1258, 'Gas hob and oven', 'Five-burner gas hob, built-in oven and extractor hood against a marble splashback ' + SUFFIX),
  kitchenSink: img('kitchen-sink', 594, 1057, 'Kitchen sink', 'Black kitchen sink with a pull-out tap on a marble worktop beneath the window ' + SUFFIX),
  // Outdoor
  exterior: img('building-exterior', 1080, 720, 'Building exterior', 'Modern building exterior and tiled courtyard of The Isle Homes serviced apartment in Enugu'),
  facade: img('building-facade', 1080, 720, 'Building', 'Contemporary white and timber-clad building with potted plants, The Isle Homes, Enugu'),
  courtyard: img('covered-courtyard', 1080, 720, 'Covered courtyard', 'Covered parking and tiled courtyard with plants ' + SUFFIX),
  entranceGate: img('building-entrance', 720, 1280, 'Building entrance', 'The Isle Apartments sign above the gated entrance, with a lawn and tiled driveway, The Isle Homes, Enugu', '50% 45%'),
  // Garden
  outdoorLounge: img('garden-lounge', 541, 722, 'Garden lounge', 'Rattan sofas with orange cushions on the garden lawn under a leafy canopy ' + SUFFIX),
  garden: img('garden-lawn-with-palms', 511, 510, 'Garden', 'Garden lawn with palms and tropical plants along the boundary wall ' + SUFFIX),
  gardenWalkway: img('garden-walkway-with-planters', 1080, 450, 'Garden walkway', 'Tiled walkway lined with potted palms and planters ' + SUFFIX),
} satisfies Record<string, MediaImage>;

export type ImageKey = keyof typeof images;

/** Video posters reuse photos from the shoot. */
const posters = {
  hero: images.livingWide,
  tour: images.livingRoom,
};

export const videos = {
  hero: {
    src: '/media/isle-homes-enugu-apartment-tour-video.mp4',
    poster: posters.hero.src,
    width: 1280,
    height: 720,
    title: 'The Isle Homes Enugu — apartment tour',
    description:
      'A film of The Isle Homes, a luxury three-bedroom serviced apartment four minutes from Akanu Ibiam International Airport, Enugu: the living room, bedrooms, kitchen and outdoor spaces.',
    duration: 90,
    published: '2026-12-08',
  },
  tour: {
    src: '/media/isle-homes-enugu-apartment-tour-video.mp4',
    poster: posters.tour.src,
    width: 1280,
    height: 720,
    title: 'The Isle Homes Enugu — apartment walkthrough',
    description:
      'Step inside The Isle Homes serviced apartment in Enugu: a walkthrough of the three-bedroom shortlet near Akanu Ibiam International Airport.',
    duration: 90,
    published: '2026-12-08',
  },
} satisfies Record<string, MediaVideo>;

export type VideoKey = keyof typeof videos;
