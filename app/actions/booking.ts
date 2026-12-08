'use server';

import { createElement } from 'react';
import { z } from 'zod';
import { bookingSchema, type ActionResult } from '@/lib/schemas';
import { makeRef } from '@/lib/ref';
import { verifyTurnstile } from '@/lib/turnstile';
import { allowSubmit } from '@/lib/rate-limit';
import { sendEmail } from '@/lib/email';
import { clientIp } from '@/lib/request';
import { formatDate, lagosTimestamp, nights } from '@/lib/dates';
import { site } from '@/content/site';
import { BookingNotification } from '@/emails/BookingNotification';
import { BookingAck } from '@/emails/BookingAck';

/** zod → honeypot → Turnstile → rate limit → team email → guest acknowledgement. */
export async function submitBooking(input: unknown): Promise<ActionResult> {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors };
  const data = parsed.data;
  const ref = makeRef();

  if (data.company) {
    console.info('[booking] honeypot filled; dropped', { ref });
    return { ok: true, ref };
  }

  const ip = await clientIp();
  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return { ok: false, error: 'The security check did not pass. Please try again.' };
  }
  if (!(await allowSubmit(ip))) {
    return {
      ok: false,
      error: "You've sent several requests in a short time. Please wait a few minutes and try again.",
    };
  }

  const n = nights(data.checkIn, data.checkOut);
  const checkIn = formatDate(data.checkIn);
  const checkOut = formatDate(data.checkOut);
  const flight = data.airportPickup ? data.flightDetails || undefined : undefined;

  const team = await sendEmail({
    kind: 'booking-notification',
    ref,
    to: process.env.BOOKINGS_TO_EMAIL || process.env.CONTACT_TO_EMAIL,
    subject: `Booking request · ${data.checkIn}–${data.checkOut} · ${data.guests} guests · ${ref}`,
    replyTo: data.email,
    idempotencyKey: `${ref}/team`,
    react: createElement(BookingNotification, {
      reference: ref,
      checkIn,
      checkOut,
      nights: n,
      guests: data.guests,
      purpose: data.purpose,
      airportPickup: data.airportPickup,
      flightDetails: flight,
      name: data.name,
      email: data.email,
      phone: data.phone,
      notes: data.notes || undefined,
      submittedAt: lagosTimestamp(),
    }),
  });
  if (!team.ok) {
    return { ok: false, error: "We couldn't send your request just now. Please try again in a moment." };
  }

  const ack = await sendEmail({
    kind: 'booking-ack',
    ref,
    to: data.email,
    subject: `Your booking request · ${ref}`,
    replyTo: process.env.BOOKINGS_TO_EMAIL || process.env.CONTACT_TO_EMAIL,
    idempotencyKey: `${ref}/ack`,
    react: createElement(BookingAck, {
      reference: ref,
      name: data.name,
      checkIn,
      checkOut,
      nights: n,
      guests: data.guests,
      airportPickup: data.airportPickup,
      phone: site.contact.phone || undefined,
      email: site.contact.email || undefined,
    }),
  });
  if (!ack.ok) console.error('[booking] acknowledgement failed; team was notified', { ref });

  return { ok: true, ref };
}
