import type { AmenityIcon } from '@/content/amenities';

const paths: Record<AmenityIcon, React.ReactNode> = {
  tv: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  pot: (
    <>
      <path d="M4 10h16v6a4 4 0 01-4 4H8a4 4 0 01-4-4z" />
      <path d="M2 10h20M9 6c0-1 1-2 3-2s3 1 3 2" />
    </>
  ),
  wifi: (
    <>
      <path d="M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0" />
      <circle cx="12" cy="19.5" r="1" />
    </>
  ),
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  bath: (
    <>
      <path d="M3 12h18v3a5 5 0 01-5 5H8a5 5 0 01-5-5z" />
      <path d="M6 12V5a2 2 0 014 0M7 20l-1 2M17 20l1 2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  plane: <path d="M2 16l20-6-3-3-7 3-5-5-2 1 3 6-4 2-2-1-1 1 3 3z" />,
  leaf: (
    <>
      <path d="M5 19c0-9 6-14 15-15-1 9-6 15-15 15z" />
      <path d="M5 19l8-8" />
    </>
  ),
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <path d="M10 18h4M9 6h6M9 9h6" />
    </>
  ),
};

/** Line icons for the nine amenities. */
export function AmenityGlyph({ name }: { name: AmenityIcon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
