import { Fragment, type CSSProperties } from 'react';

type Tag = 'h1' | 'h2' | 'h3' | 'p';

/** Parses `*word*` segments as italic. */
function segments(text: string): { text: string; em: boolean }[] {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((s) => (s.startsWith('*') && s.endsWith('*') ? { text: s.slice(1, -1), em: true } : { text: s, em: false }));
}

export function plainText(text: string): string {
  return text.replace(/\*/g, '');
}

/**
 * Heading split into words, each inside an overflow-hidden wrapper so it can rise in 3D
 * (yPercent 115 → 0, rotateX −80 → 0; animated by PageMotion or the owning scene).
 * The heading keeps its real text for screen readers via aria-label; the word spans are aria-hidden.
 * Renders as plain visible text without JS.
 */
export function SplitHeading({
  as: Tag = 'h2',
  text,
  className,
  style,
  id,
  manual = false,
  eyebrow,
}: {
  as?: Tag;
  text: string;
  className?: string;
  style?: CSSProperties;
  id?: string;
  /** true: the owning component animates it (e.g. the hero), PageMotion leaves it alone. */
  manual?: boolean;
  /** Small line rendered inside the heading above the words (e.g. 'Serviced apartment · Enugu'), so it counts as heading text. */
  eyebrow?: { text: string; spoken: string; className?: string };
}) {
  const words: { word: string; em: boolean }[] = [];
  for (const seg of segments(text)) {
    for (const word of seg.text.split(/\s+/).filter(Boolean)) words.push({ word, em: seg.em });
  }
  return (
    <Tag
      id={id}
      className={className}
      style={style}
      aria-label={eyebrow ? `${eyebrow.spoken}: ${plainText(text)}` : plainText(text)}
      data-split={manual ? 'manual' : ''}
    >
      {eyebrow ? (
        <span className={eyebrow.className ?? 'label'} aria-hidden="true">
          {eyebrow.text}
        </span>
      ) : null}
      {words.map((w, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : null}
          <span className="w" aria-hidden="true">
            <span>{w.em ? <em>{w.word}</em> : w.word}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
