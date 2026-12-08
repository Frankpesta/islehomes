import { site } from '@/content/site';
import { amenityItems } from '@/content/amenities';
import { faqs, pages, type PageKey } from '@/content/seo';
import { abs } from '@/lib/seo';

export const dynamic = 'force-static';

/**
 * /llms.txt — a plain-language summary for AI assistants and AI search (ChatGPT, Perplexity,
 * Google AI Overviews). Built from the same content files as the site, so it never drifts.
 */
export function GET() {
  const c = site.contact;
  const lines = [
    `# ${site.name} — serviced apartment in Enugu, Nigeria`,
    '',
    `> ${pages.home.description}`,
    '',
    '## Key facts',
    '- Type: luxury, stylishly furnished three-bedroom serviced apartment for short-term lets (shortlet).',
    '- Location: a secure and serene setting in Enugu, Enugu State, Nigeria.',
    '- About 4 minutes from Akanu Ibiam International Airport (ENU); about 10 minutes from Enugu city centre.',
    '- Three bedrooms, each with a private en-suite bathroom; large living room; fully equipped kitchen; outdoor garden.',
    '- Suits business travellers (meeting facilities, support services), families, groups and extended stays.',
    '- Booking: request online at ' + abs('/book') + '; availability and rate confirmed by email, usually the same day. No online payment.',
    ...(c.address ? [`- Address: ${c.address}, ${site.city}`] : []),
    ...(c.phone ? [`- Phone: ${c.phone}`] : []),
    ...(c.email ? [`- Email: ${c.email}`] : []),
    '',
    '## Amenities',
    ...amenityItems.map((a) => `- ${a.title}${a.extraFee ? ' (extra fee)' : ''}: ${a.description}`),
    '',
    '## Pages',
    ...(Object.keys(pages) as PageKey[]).map((k) => `- [${pages[k].title}](${abs(pages[k].path)}): ${pages[k].description}`),
    '',
    '## Frequently asked questions',
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ];
  return new Response(lines.join('\n'), {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  });
}
