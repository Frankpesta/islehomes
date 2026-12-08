import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
];

const nextConfig: NextConfig = {
  // NEXT_DIST_DIR lets a local production build/test run (e.g. NEXT_DIST_DIR=.next-check) sit beside
  // a running `pnpm dev` without overwriting its .next folder. Unset everywhere else, including Vercel.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920, 2400],
    // Optimised variants are cached for a week; real photos will replace placeholders under the same names.
    minimumCacheTTL: 604800,
  },
  experimental: {
    optimizePackageImports: ['gsap'],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        // Same file names are reused when a photo is swapped,
        // so cache for a week and revalidate rather than marking immutable.
        source: '/media/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      {
        source: '/brand/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
    ];
  },
  async redirects() {
    // Common guessable URLs → canonical pages (keeps link equity from typed or shared links).
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/booking', destination: '/book', permanent: true },
      { source: '/book-now', destination: '/book', permanent: true },
      { source: '/photos', destination: '/gallery', permanent: true },
      { source: '/our-gallery', destination: '/gallery', permanent: true },
      { source: '/faqs', destination: '/faq', permanent: true },
    ];
  },
};

export default nextConfig;
