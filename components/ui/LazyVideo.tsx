'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { MQ } from '@/lib/gsap';
import { track } from '@/lib/analytics';

type Props = {
  src: string;
  poster?: string;
  width: number;
  height: number;
  label: string;
  className?: string;
  /** Analytics name sent with video_play on first autoplay. */
  name?: string;
};

/**
 * Muted, looping, playsInline background video with metadata-only preload.
 * Plays only while on screen (IntersectionObserver) and never autoplays under reduced motion
 * or data saver — the poster shows instead.
 */
export const LazyVideo = forwardRef<HTMLVideoElement, Props>(function LazyVideo(
  { src, poster, width, height, label, className, name },
  forwarded,
) {
  const ref = useRef<HTMLVideoElement>(null);
  useImperativeHandle(forwarded, () => ref.current as HTMLVideoElement);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true; // React does not always write the muted attribute; autoplay needs it
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const reduce = window.matchMedia(MQ.reduce);
    if (conn?.saveData) return;
    let tracked = false;
    let visible = false;

    const sync = () => {
      if (visible && !reduce.matches) {
        video.play().then(
          () => {
            if (!tracked && name) {
              tracked = true;
              track('video_play', { video: name, autoplay: true });
            }
          },
          () => {},
        );
      } else video.pause();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        sync();
      },
      { threshold: 0.15 },
    );
    io.observe(video);
    reduce.addEventListener('change', sync);
    return () => {
      io.disconnect();
      reduce.removeEventListener('change', sync);
      video.pause();
    };
  }, [name]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
});
