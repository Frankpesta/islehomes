import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { pages } from '@/content/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · Serviced Apartment, Enugu`,
    short_name: site.shortName,
    description: pages.home.description,
    start_url: '/',
    display: 'browser',
    background_color: '#0e2c30',
    theme_color: '#0e2c30',
    lang: 'en-NG',
    categories: ['travel', 'lifestyle'],
    icons: [
      { src: site.brand.logo, sizes: `${site.brand.logoWidth}x${site.brand.logoHeight}`, type: 'image/png' },
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
