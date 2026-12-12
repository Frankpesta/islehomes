import { contact } from '@/content/contact';
import { site } from '@/content/site';
import { Reveal } from '@/components/motion/primitives';
import { Tbd } from '@/components/ui/Tbd';
import { InstagramIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/ui/icons';

/** Phone (tel:), email (mailto:), address and Instagram. Missing values show <Tbd/>. */
export function ContactInfo() {
  const c = site.contact;
  const t = contact.info;
  return (
    <div className="cinfo">
      <Reveal>
        <PhoneIcon />
        <span>
          <b>{t.phone}</b>
          {c.phone ? <a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a> : <Tbd />}
        </span>
      </Reveal>
      <Reveal>
        <MailIcon />
        <span>
          <b>{t.email}</b>
          {c.email ? <a href={`mailto:${c.email}`}>{c.email}</a> : <Tbd />}
        </span>
      </Reveal>
      <Reveal>
        <PinIcon />
        <span>
          <b>{t.address}</b>
          {c.address ? c.address : <Tbd />} · {c.addressNote}
        </span>
      </Reveal>
      <Reveal>
        <InstagramIcon />
        <span>
          <b>{t.instagram}</b>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
            {t.instagramCta}
          </a>
        </span>
      </Reveal>
    </div>
  );
}
