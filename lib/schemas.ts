/**
 * Shared zod schemas: the same rules validate on the client (react-hook-form) and in the Server Actions.
 */
import { z } from 'zod';
import { contactSubjects } from '@/content/contact';
import { book } from '@/content/book';
import { isIsoDate, nights, todayInLagos } from './dates';

const phonePattern = /^[+\d\s()-]{7,20}$/;

const name = z
  .string()
  .trim()
  .min(2, 'Please add your full name')
  .max(80, 'Please keep your name under 80 characters');

const email = z.string().trim().email('Enter a valid email address');

/** Honeypot: real people never see or fill this field. Checked in the action after parsing. */
const honeypot = z.string().max(500).optional();

const turnstileToken = z.string().min(1, 'Please complete the security check');

export const contactSchema = z.object({
  name,
  email,
  phone: z
    .string()
    .trim()
    .regex(phonePattern, 'Enter a valid phone number')
    .optional()
    .or(z.literal('')),
  subject: z.enum(contactSubjects, { message: 'Choose a subject' }),
  message: z
    .string()
    .trim()
    .min(10, 'A short message, please (10+ characters)')
    .max(1200, 'Please keep your message under 1200 characters'),
  company: honeypot,
  turnstileToken,
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

const isoDate = (missing: string) =>
  z
    .string()
    .min(1, missing)
    .refine((v) => isIsoDate(v), 'Enter a valid date');

export const bookingSchema = z
  .object({
    checkIn: isoDate('Choose a check-in date'),
    checkOut: isoDate('Choose a check-out date'),
    guests: z.coerce
      .number()
      .int()
      .min(book.guests.min, `At least ${book.guests.min} guest`)
      .max(book.guests.max, `At most ${book.guests.max} guests`),
    purpose: z.enum(book.form.purposes),
    // FormData and JSON both work: "true" / "on" / true are on; anything else is off.
    airportPickup: z.preprocess((v) => v === true || v === 'true' || v === 'on', z.boolean()),
    flightDetails: z.string().trim().max(120, 'Please keep this under 120 characters').optional(),
    name,
    email,
    phone: z
      .string()
      .trim()
      .regex(phonePattern, 'Enter a phone number we can reach')
      .refine((v) => {
        const digits = v.replace(/\D/g, '').length;
        return digits >= 7 && digits <= 15;
      }, 'Enter a phone number we can reach'),
    notes: z.string().trim().max(800, 'Please keep this under 800 characters').optional(),
    company: honeypot,
    turnstileToken,
  })
  .refine((d) => !isIsoDate(d.checkIn) || d.checkIn >= todayInLagos(), {
    path: ['checkIn'],
    message: 'Choose today or later',
  })
  .refine((d) => !isIsoDate(d.checkIn) || !isIsoDate(d.checkOut) || d.checkOut > d.checkIn, {
    path: ['checkOut'],
    message: 'Check-out must be after check-in',
  })
  .refine((d) => nights(d.checkIn, d.checkOut) <= book.maxNights, {
    path: ['checkOut'],
    message: `Maximum ${book.maxNights} nights online`,
  });

export type BookingInput = z.input<typeof bookingSchema>;
export type BookingData = z.output<typeof bookingSchema>;

/** What every Server Action returns. */
export type ActionResult =
  | { ok: true; ref: string }
  | { ok: false; fieldErrors: Record<string, string[] | undefined> }
  | { ok: false; error: string };
