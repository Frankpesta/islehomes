'use client';

import { gallery, galleryFilters, type GalleryFilter } from '@/content/gallery';

/** Pill toggle buttons (aria-pressed). */
export function GalleryFilters({ value, onChange }: { value: GalleryFilter; onChange: (f: GalleryFilter) => void }) {
  return (
    <div className="filters" role="group" aria-label={gallery.filterLabel}>
      {galleryFilters.map((f) => (
        <button key={f.key} type="button" aria-pressed={value === f.key} onClick={() => onChange(f.key)}>
          {f.label}
        </button>
      ))}
    </div>
  );
}
