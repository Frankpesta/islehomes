'use client';

import { useEffect, useRef, useState } from 'react';
import { contact } from '@/content/contact';
import { site } from '@/content/site';
import { mapsEmbedKey } from '@/lib/public-env';

/**
 * Google Map of the exact address (falls back to a search for the airport until the address is set).
 * A schematic placeholder shows until the map scrolls near the viewport, then the iframe loads lazily.
 */
export function MapEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const t = contact.map;
  const query = site.contact.address ? `${site.contact.address}, ${site.city}` : site.contact.mapFallbackQuery;
  const q = encodeURIComponent(query);
  const src = mapsEmbedKey
    ? `https://www.google.com/maps/embed/v1/place?key=${mapsEmbedKey}&q=${q}`
    : `https://maps.google.com/maps?q=${q}&z=13&output=embed`;
  const openHref = `https://www.google.com/maps/search/?api=1&query=${q}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="map" ref={ref} data-up="">
      <svg viewBox="0 0 1200 460" role="img" aria-label={t.schematicLabel} preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="gridp" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0v40" fill="none" stroke="rgba(255,255,255,.05)" />
          </pattern>
        </defs>
        <rect width="1200" height="460" fill="url(#gridp)" />
        <path d="M-20 330C200 300 300 380 520 320S860 200 1220 240" stroke="rgba(255,255,255,.18)" strokeWidth="18" fill="none" strokeLinecap="round" />
        <path d="M180 -20C240 120 260 220 330 470M700 -20C690 120 760 260 720 470M960 -20 900 470" stroke="rgba(255,255,255,.1)" strokeWidth="8" fill="none" />
        <path d="M820 170l250-70" stroke="rgba(255,255,255,.28)" strokeWidth="26" strokeLinecap="round" />
        <path d="M600 280C680 240 760 210 830 180" stroke="#ff6a3d" strokeWidth="3" strokeDasharray="8 8" fill="none" />
        <path d="M250 320C380 330 470 310 590 285" stroke="#d9ccb7" strokeWidth="3" strokeDasharray="8 8" fill="none" />
        <g transform="translate(960 120)">
          <circle r="7" fill="#d9ccb7" />
          <text x="16" y="-12" fill="#d9ccb7" fontSize="17" fontFamily="Manrope, sans-serif">{t.airport}</text>
          <text x="16" y="10" fill="#9fb3b0" fontSize="14" fontFamily="Manrope, sans-serif">{t.airportTime}</text>
        </g>
        <g transform="translate(220 320)">
          <circle r="7" fill="#d9ccb7" />
          <text x="-10" y="34" fill="#d9ccb7" fontSize="17" fontFamily="Manrope, sans-serif">{t.city}</text>
          <text x="-10" y="54" fill="#9fb3b0" fontSize="14" fontFamily="Manrope, sans-serif">{t.cityTime}</text>
        </g>
        <g transform="translate(600 282)">
          <circle r="34" fill="#ff6a3d" opacity=".18" />
          <circle r="12" fill="#ff6a3d" />
          <text x="22" y="-18" fill="#fff" fontSize="22" fontFamily="Fraunces, Georgia, serif">{t.pin}</text>
        </g>
      </svg>
      {load ? <iframe src={src} title={t.title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /> : null}
      <div className="mapbar">
        <span>{site.contact.address || site.contact.addressNote}</span>
        <a className="btn" href={openHref} target="_blank" rel="noopener noreferrer">
          {t.open}
        </a>
      </div>
    </div>
  );
}
