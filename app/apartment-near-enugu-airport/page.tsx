import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { GuidePage } from '@/components/seo/GuidePage';

export const metadata: Metadata = pageMetadata('airport');

export default function AirportPage() {
  return <GuidePage guideKey="airport" crumb="Apartment near Enugu airport" />;
}
