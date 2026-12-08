import Image from 'next/image';
import { book } from '@/content/book';
import { images } from '@/content/media';
import { formatDate, nights } from '@/lib/dates';

type Props = { checkIn: string; checkOut: string; guests: number; pickup: boolean };

/** Sticky lagoon card: apartment photo, dates, nights, guests and pickup. */
export function BookingSummary({ checkIn, checkOut, guests, pickup }: Props) {
  const s = book.summary;
  const img = images[s.image];
  const n = nights(checkIn, checkOut);
  return (
    <aside className="summary" aria-label="Booking summary" data-up="">
      <Image src={img.src} width={img.width} height={img.height} alt={s.alt} sizes="(max-width: 900px) 100vw, 420px" />
      <div className="in">
        <h3>{s.title}</h3>
        <dl>
          <dt>{s.checkIn}</dt>
          <dd>{formatDate(checkIn)}</dd>
          <dt>{s.checkOut}</dt>
          <dd>{formatDate(checkOut)}</dd>
          <dt>{s.nights}</dt>
          <dd data-testid="summary-nights">{n > 0 ? n : '—'}</dd>
          <dt>{s.guests}</dt>
          <dd>{guests}</dd>
          <dt>{s.pickup}</dt>
          <dd>{pickup ? s.pickupYes : s.pickupNo}</dd>
        </dl>
        <p className="note">{s.note}</p>
      </div>
    </aside>
  );
}
