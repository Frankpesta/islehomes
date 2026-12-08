import { Details, P, RefBadge, Shell, Title } from './components/Shell';

export type ContactAckProps = {
  reference: string;
  name: string;
  subject: string;
  message: string;
  phone?: string;
  whatsapp?: string;
};

export function ContactAck({ reference, name, subject, message, phone, whatsapp }: ContactAckProps) {
  const first = name.split(/\s+/)[0] || name;
  return (
    <Shell preview="We've received your message and will reply shortly.">
      <Title>Thank you, {first}</Title>
      <RefBadge value={reference} />
      <P>We&apos;ve received your message and will respond promptly. Here is a copy for your records:</P>
      <Details
        rows={[
          ['Subject', subject],
          ['Message', message],
        ]}
      />
      {phone || whatsapp ? (
        <P>
          Need us sooner?{phone ? ` Call ${phone}.` : ''}
          {whatsapp ? ` WhatsApp: https://wa.me/${whatsapp}` : ''}
        </P>
      ) : null}
      <P>We appreciate your time and look forward to connecting with you soon!</P>
    </Shell>
  );
}

ContactAck.PreviewProps = {
  reference: 'IH-261207-7K2M',
  name: 'Ada Okafor',
  subject: 'Business / corporate stay',
  message: 'Hello, we need the apartment for two colleagues from 12–19 January. Is airport pickup available?',
} satisfies ContactAckProps;

export default ContactAck;
