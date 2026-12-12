export const contactSubjects = [
  'Booking enquiry',
  'Business / corporate stay',
  'Airport pickup',
  'Something else',
] as const;

export type ContactSubject = (typeof contactSubjects)[number];

export const contact = {
  header: { label: 'Contact us', title: 'Connect with Us' },
  intro: [
    "Thank you for reaching out! We value your inquiry and will respond promptly. To ensure a swift and efficient communication, please use our website's contact form or send a direct email to the provided address.",
    'We kindly request that you keep your message concise and clear, allowing us to better understand your needs and provide a timely response. We appreciate your time and look forward to connecting with you soon!',
  ],
  info: {
    phone: 'Phone number',
    email: 'Email',
    address: 'Address',
    instagram: 'Instagram',
    instagramCta: 'Follow us on Instagram',
  },
  form: {
    title: 'Send us a message',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone (optional)',
    subject: 'Subject',
    message: 'Message',
    messagePlaceholder: 'Keep it short and clear — dates, guests and any questions.',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Message received',
    successBody: "Thank you — we'll reply by email shortly. Your reference is",
    again: 'Send another',
  },
  map: {
    title: 'Map showing The Isle Homes near Akanu Ibiam International Airport, Enugu',
    open: 'Open in Google Maps',
    schematicLabel:
      'Schematic map: Isle Homes near Akanu Ibiam International Airport, about 10 minutes from Enugu city centre',
    airport: 'Akanu Ibiam Intl Airport',
    airportTime: '≈ 4 min',
    city: 'City centre',
    cityTime: '≈ 10 min',
    pin: 'The Isle Homes',
  },
};
