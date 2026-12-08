import Image from 'next/image';
import type { CSSProperties, Ref } from 'react';
import { site } from '@/content/site';

/**
 * The apartment's logo mark, from public/brand (swap the file to rebrand everywhere).
 * Decorative by default: the surrounding link or heading carries the accessible name.
 */
export function BrandMark({
  size = 30,
  className,
  style,
  ref,
  priority,
}: {
  size?: number;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLImageElement>;
  priority?: boolean;
}) {
  const { mark, markWidth, markHeight } = site.brand;
  return (
    <Image
      ref={ref}
      src={mark}
      width={size}
      height={Math.round((size * markHeight) / markWidth)}
      alt=""
      aria-hidden="true"
      unoptimized
      priority={priority}
      className={className}
      style={style}
    />
  );
}
