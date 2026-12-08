import { Details, P, RefBadge, Shell, Title } from './components/Shell';

export type ContactNotificationProps = {
  reference: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  submittedAt: string;
};

export function ContactNotification({ reference, name, email, phone, subject, message, submittedAt }: ContactNotificationProps) {
  return (
    <Shell preview={`New enquiry from ${name}: ${subject}`}>
      <Title>New enquiry · {subject}</Title>
      <RefBadge value={reference} />
      <P>Reply to this email to answer {name} directly.</P>
      <Details
        rows={[
          ['Name', name],
          ['Email', email],
          ['Phone', phone || '—'],
          ['Subject', subject],
          ['Message', message],
          ['Received', submittedAt],
        ]}
      />
    </Shell>
  );
}

ContactNotification.PreviewProps = {
  reference: 'IH-261207-7K2M',
  name: 'Ada Okafor',
  email: 'ada@example.com',
  phone: '+234 800 000 0000',
  subject: 'Business / corporate stay',
  message: 'Hello, we need the apartment for two colleagues from 12–19 January. Is airport pickup available?',
  submittedAt: '7 Dec 2026, 14:05 WAT',
} satisfies ContactNotificationProps;

export default ContactNotification;
