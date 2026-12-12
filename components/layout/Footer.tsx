import { site } from '@/content/site';
import { lagosYear } from '@/lib/dates';
import { Tbd } from '@/components/ui/Tbd';
import { TransitionLink } from './PageTransition';

export function Footer() {
  const { contact, footer } = site;
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fword" aria-hidden="true">
          {footer.wordmark}
        </div>
        <div className="fcols">
          <div>
            <span className="fhead">{footer.title}</span>
            <p>{footer.blurb}</p>
            <TransitionLink className="btn" href={site.bookCta.href} event="cta_book_click" eventLabel="footer">
              {site.bookCta.label}
            </TransitionLink>
          </div>
          <nav aria-label="Footer">
            <span className="fhead">{footer.exploreLabel}</span>
            {site.nav.map((item) => (
              <TransitionLink key={item.href} href={item.href}>
                {item.label}
              </TransitionLink>
            ))}
          </nav>
          <nav aria-label="Guides">
            <span className="fhead">{footer.guidesLabel}</span>
            {footer.guides.map((item) => (
              <TransitionLink key={item.href} href={item.href}>
                {item.label}
              </TransitionLink>
            ))}
          </nav>
          <div>
            <span className="fhead">{footer.reachLabel}</span>
            <span className="fline">
              {footer.phoneLabel}{' '}
              {contact.phone ? <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a> : <Tbd />}
            </span>
            <span className="fline">
              {footer.emailLabel}{' '}
              {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <Tbd />}
            </span>
            <span className="fline">
              {footer.instagramLabel}{' '}
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                {site.instagram.handle}
              </a>
            </span>
            <span className="fline">{footer.location}</span>
          </div>
        </div>
        <div className="fbase">
          <span>
            © {lagosYear()} {footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}
