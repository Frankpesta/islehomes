import type { Metadata, Viewport } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { site } from '@/content/site';
import { pages } from '@/content/seo';
import { isIndexable } from '@/lib/seo';
import { gaId, siteUrl } from '@/lib/public-env';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { PageTransition } from '@/components/layout/PageTransition';
import { Preloader } from '@/components/layout/Preloader';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-fraunces',
});

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
});

const indexable = isIndexable();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: pages.home.title, template: `%s · ${site.name} Enugu` },
  description: pages.home.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  category: 'travel',
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false, address: false, email: false },
  robots: indexable
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
      }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_NG',
    title: pages.home.title,
    description: pages.home.description,
  },
  twitter: { card: 'summary_large_image' },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
  other: { 'geo.region': 'NG-EN', 'geo.placename': 'Enugu' },
};

export const viewport: Viewport = {
  themeColor: '#0e2c30',
  colorScheme: 'light dark',
};

/**
 * Runs before first paint:
 *  - html.js: JS is available, so the preloader may cover the page (without JS it never shows).
 *  - html.rm: reduced motion, or a search/link-preview crawler: no preloader, no intro, static page.
 *  - data-intro="pending": entrance animations wait for the cover to lift (lib/intro.ts).
 *  - data-loader="quick": not the first visit this session; skip the full intro.
 *  - Failsafe: if the app never boots, remove the cover after 8 s so content is reachable.
 */
const boot = `(function(){var d=document.documentElement;d.classList.add('js');
if(matchMedia('(prefers-reduced-motion: reduce)').matches||/bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegrambot|linkedinbot|embedly|bingpreview|google-inspectiontool/i.test(navigator.userAgent)){d.classList.add('rm');return}
d.setAttribute('data-intro','pending');
try{if(sessionStorage.getItem('ih-visited'))d.setAttribute('data-loader','quick')}catch(e){}
setTimeout(function(){if(d.getAttribute('data-intro')==='pending'&&!window.__ihBooted){d.classList.add('boot-failed');d.removeAttribute('data-intro')}},8000)})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${fraunces.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          {site.skipLink}
        </a>
        <SmoothScroll>
          <PageTransition>
            <Preloader />
            <Nav />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </PageTransition>
        </SmoothScroll>
        <Analytics />
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
