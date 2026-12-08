import { site } from '@/content/site';

/** Dashed chip marking content the client still has to supply (phone, email, address…). */
export function Tbd({ label = site.tbdLabel }: { label?: string }) {
  return <span className="tbd">{label}</span>;
}
