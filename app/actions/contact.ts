'use server';

import { createElement } from 'react';
import { z } from 'zod';
import { contactSchema, type ActionResult } from '@/lib/schemas';
import { makeRef } from '@/lib/ref';
import { verifyTurnstile } from '@/lib/turnstile';
import { allowSubmit } from '@/lib/rate-limit';
import { sendEmail } from '@/lib/email';
import { clientIp } from '@/lib/request';
import { lagosTimestamp } from '@/lib/dates';
import { site } from '@/content/site';
import { ContactNotification } from '@/emails/ContactNotification';
import { ContactAck } from '@/emails/ContactAck';

/** zod → honeypot → Turnstile → rate limit → team email → guest acknowledgement. */
export async function submitContact(input: unknown): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors };
  const data = parsed.data;
  const ref = makeRef();

  if (data.company) {
    console.info('[contact] honeypot filled; dropped', { ref });
    return { ok: true, ref };
  }

  const ip = await clientIp();
  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return { ok: false, error: 'The security check did not pass. Please try again.' };
  }
  if (!(await allowSubmit(ip))) {
    return {
      ok: false,
      error: "You've sent several messages in a short time. Please wait a few minutes and try again.",
    };
  }

  const team = await sendEmail({
    kind: 'contact-notification',
    ref,
    to: process.env.CONTACT_TO_EMAIL,
    subject: `New enquiry · ${data.subject} · ${data.name} · ${ref}`,
    replyTo: data.email,
    idempotencyKey: `${ref}/team`,
    react: createElement(ContactNotification, {
      reference: ref,
      name: data.name,
      email: data.email,
      phone: data.phone || undefined,
      subject: data.subject,
      message: data.message,
      submittedAt: lagosTimestamp(),
    }),
  });
  if (!team.ok) {
    return { ok: false, error: "We couldn't send your message just now. Please try again in a moment." };
  }

  const ack = await sendEmail({
    kind: 'contact-ack',
    ref,
    to: data.email,
    subject: "We've received your message · Isle Homes",
    replyTo: process.env.CONTACT_TO_EMAIL,
    idempotencyKey: `${ref}/ack`,
    react: createElement(ContactAck, {
      reference: ref,
      name: data.name,
      subject: data.subject,
      message: data.message,
      phone: site.contact.phone || undefined,
      whatsapp: site.contact.whatsapp || undefined,
    }),
  });
  if (!ack.ok) console.error('[contact] acknowledgement failed; team was notified', { ref });

  return { ok: true, ref };
}
