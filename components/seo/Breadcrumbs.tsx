import { TransitionLink } from '@/components/layout/PageTransition';

/** Visible breadcrumb trail (mirrors the BreadcrumbList structured data). */
export function Breadcrumbs({ trail }: { trail: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        <li>
          <TransitionLink href="/">Home</TransitionLink>
        </li>
        {trail.map((c) => (
          <li key={c.name}>
            {c.href ? <TransitionLink href={c.href}>{c.name}</TransitionLink> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
