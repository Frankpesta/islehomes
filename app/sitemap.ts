import type { MetadataRoute } from 'next';
import { pages, updated, type PageKey } from '@/content/seo';
import { images, videos, type ImageKey, type MediaVideo } from '@/content/media';
import { galleryItems } from '@/content/gallery';
import { home } from '@/content/home';
import { book } from '@/content/book';
import { about } from '@/content/about';
import { amenityItems } from '@/content/amenities';
import { guides } from '@/content/seo';
import { abs } from '@/lib/seo';

/** Images that appear on each page → image sitemap entries (Google Images discovery). */
function pageImages(key: PageKey): string[] {
  const keys: ImageKey[] = (() => {
    switch (key) {
      case 'home':
        return ['livingWide', ...home.deck.cards.map((c) => c.image), ...home.services.panels.map((p) => p.image)];
      case 'about':
        return [about.wide.image, ...about.trio.map((t) => t.image)];
      case 'amenities':
        return amenityItems.map((a) => a.image);
      case 'book':
        return [book.summary.image];
      case 'whereToStay':
      case 'airport': {
        const g = guides[key];
        return [g.hero, ...g.sections.flatMap((s) => (s.image ? [s.image] : []))];
      }
      default:
        return [pages[key].image];
    }
  })();
  const urls = keys.map((k) => abs(images[k].src));
  if (key === 'gallery') urls.push(...galleryItems.filter((i) => i.type === 'image').map((i) => abs(i.src)));
  return [...new Set(urls)];
}

const video = (v: MediaVideo) => ({
  title: v.title,
  description: v.description,
  thumbnail_loc: abs(v.poster),
  content_loc: abs(v.src),
  duration: v.duration,
  publication_date: v.published,
  family_friendly: 'yes' as const,
});

const priority: Record<PageKey, number> = {
  home: 1,
  book: 0.9,
  gallery: 0.8,
  amenities: 0.8,
  whereToStay: 0.8,
  airport: 0.8,
  about: 0.7,
  faq: 0.7,
  contact: 0.6,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pages) as PageKey[]).map((key) => ({
    url: abs(pages[key].path),
    lastModified: updated[key],
    changeFrequency: 'monthly',
    priority: priority[key],
    images: pageImages(key),
    ...(key === 'home' || key === 'gallery' ? { videos: [video(videos.tour), video(videos.hero)] } : {}),
  }));
}
