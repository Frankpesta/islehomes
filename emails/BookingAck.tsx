import { Details, P, RefBadge, Shell, Title } from './components/Shell';

export type BookingAckProps = {
  reference: string;
  name: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  airportPickup: boolean;
  phone?: string;
  email?: string;
};

export function BookingAck(p: BookingAckProps) {
  const first = p.name.split(/\s+/)[0] || p.name;
  return (
    <Shell preview="We'll confirm availability and your rate shortly.">
      <Title>Thank you, {first}</Title>
      <RefBadge value={p.reference} />
      <P>We&apos;ve received your booking request for The Isle Homes. We&apos;ll confirm availability and your rate shortly.</P>
      <Details
        rows={[
          ['Check-in', p.checkIn],
          ['Check-out', p.checkOut],
          ['Nights', String(p.nights)],
          ['Guests', String(p.guests)],
          ['Airport pickup', p.airportPickup ? 'Requested (extra fee)' : 'No'],
        ]}
      />
      <P style={{ fontSize: 14, color: '#566463' }}>
        No payment has been taken. Your stay is confirmed only once our team replies.
      </P>
      {p.phone || p.email ? (
        <P>
          Questions? {p.phone ? `Call ${p.phone}` : ''}
          {p.phone && p.email ? ' or ' : ''}
          {p.email ? `email ${p.email}` : ''}.
        </P>
      ) : null}
    </Shell>
  );
}

BookingAck.PreviewProps = {
  reference: 'IH-261207-Q4TZ',
  name: 'Ada Okafor',
  checkIn: '2027-01-12',
  checkOut: '2027-01-19',
  nights: 7,
  guests: 3,
  airportPickup: true,
} satisfies BookingAckProps;

export default BookingAck;
