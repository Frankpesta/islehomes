import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { GuidePage } from '@/components/seo/GuidePage';

export const metadata: Metadata = pageMetadata('whereToStay');

export default function WhereToStayPage() {
  return <GuidePage guideKey="whereToStay" crumb="Where to stay in Enugu" />;
}
