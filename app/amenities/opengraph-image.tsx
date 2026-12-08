import { ogAlt, ogImage, ogSize } from '@/lib/og';

export const alt = ogAlt('amenities');
export const size = ogSize;
export const contentType = 'image/png';

export default function OpengraphImage() {
  return ogImage('amenities');
}
