import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/public-env';
import { isIndexable } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  // Preview/staging deployments must never be indexed (duplicate content).
  if (!isIndexable()) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    // Never block /_next/: Google needs the JS and CSS to render pages.
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
