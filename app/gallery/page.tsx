import type { Metadata } from 'next';
import { galleryItems } from '@/content/gallery';
import { jsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageMotion } from '@/components/motion/PageMotion';
import { Tunnel } from '@/components/gallery/Tunnel';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';

export const metadata: Metadata = pageMetadata('gallery');

export default function GalleryPage() {
  return (
    <PageMotion>
      <JsonLd data={jsonLd.gallery(galleryItems)} />
      <Tunnel />
      <GalleryGrid />
    </PageMotion>
  );
}
