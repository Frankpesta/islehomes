import { Cta, Details, P, RefBadge, Shell, Title } from './components/Shell';

export type BookingNotificationProps = {
  reference: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  purpose: string;
  airportPickup: boolean;
  flightDetails?: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
  submittedAt: string;
};

export function BookingNotification(p: BookingNotificationProps) {
  const subject = encodeURIComponent(`Your booking request · ${p.reference}`);
  const confirm = encodeURIComponent(
    `Hello ${p.name},\n\nGood news — The Isle Homes is available from ${p.checkIn} to ${p.checkOut} (${p.nights} nights) for ${p.guests} guests.\n\nYour rate: \n\n`,
  );
  const decline = encodeURIComponent(
    `Hello ${p.name},\n\nThank you for your request. Unfortunately the apartment is not available from ${p.checkIn} to ${p.checkOut}.\n\n`,
  );
  return (
    <Shell preview={`${p.nights} nights from ${p.checkIn} · ${p.guests} guests · ${p.name}`}>
      <Title>Booking request</Title>
      <RefBadge value={p.reference} />
      <Details
        rows={[
          ['Check-in', p.checkIn],
          ['Check-out', p.checkOut],
          ['Nights', String(p.nights)],
          ['Guests', String(p.guests)],
          ['Purpose', p.purpose],
          ['Airport pickup', p.airportPickup ? `Yes (extra fee)${p.flightDetails ? ` · ${p.flightDetails}` : ''}` : 'No'],
          ['Name', p.name],
          ['Email', p.email],
          ['Phone', p.phone],
          ['Special requests', p.notes || '—'],
          ['Received', p.submittedAt],
        ]}
      />
      <P>Quick replies:</P>
      <Cta href={`mailto:${p.email}?subject=${subject}&body=${confirm}`}>Confirm availability</Cta>
      <Cta ghost href={`mailto:${p.email}?subject=${subject}&body=${decline}`}>
        Not available
      </Cta>
    </Shell>
  );
}

BookingNotification.PreviewProps = {
  reference: 'IH-261207-Q4TZ',
  checkIn: '2027-01-12',
  checkOut: '2027-01-19',
  nights: 7,
  guests: 3,
  purpose: 'Business',
  airportPickup: true,
  flightDetails: 'Flight number · 14:30',
  name: 'Ada Okafor',
  email: 'ada@example.com',
  phone: '+234 800 000 0000',
  notes: 'Late check-in please.',
  submittedAt: '7 Dec 2026, 14:05 WAT',
} satisfies BookingNotificationProps;

export default BookingNotification;
