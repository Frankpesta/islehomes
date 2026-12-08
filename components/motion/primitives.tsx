/**
 * Server-rendered markup for the scroll primitives. Each renders fully visible content;
 * <PageMotion> reads the data attributes and sets start states in JS (PRD §6).
 */
import { Fragment, type CSSProperties, type ElementType, type ReactNode } from 'react';

/** Word-by-word light-up: opacity 0.14 → 1, scrubbed from top 80% to bottom 45%. */
export function WordReveal({
  text,
  className,
  as: Tag = 'p',
}: {
  text: string;
  className?: string;
  as?: ElementType;
}) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag className={className} data-words="">
      {words.map((w, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : null}
          <span className="w2">{w}</span>
        </Fragment>
      ))}
    </Tag>
  );
}

/** Batched fade-up: y 50 → 0, opacity, rotateX −12 → 0, stagger 0.08, once. */
export function Reveal({
  as: Tag = 'div',
  className,
  style,
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  id?: string;
  [attr: `data-${string}`]: string | undefined;
}) {
  return (
    <Tag className={className} style={style} data-up="" {...rest}>
      {children}
    </Tag>
  );
}

/** Number that counts 0 → value over 1.6 s (power2.out) on enter. Renders the final value without JS. */
export function Counter({ value }: { value: number }) {
  return <b data-count={value}>{value}</b>;
}

/** Clip-path inset(30% 8% 0 8% round 28px) → inset(0 round 28px), scrubbed. */
export function MaskReveal({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={className} data-mask="">
      {children}
    </div>
  );
}

/** Parallax wrapper: the child image (120% of the frame) moves yPercent −12 → 0, scrubbed. */
export function Parallax({ children }: { children: ReactNode }) {
  return <div data-par="">{children}</div>;
}
