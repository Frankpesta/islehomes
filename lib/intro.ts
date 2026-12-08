/**
 * Intro gate. While the preloader or the page-transition curtain covers the screen,
 * <html data-intro="pending"> is set. Entrance animations (hero porthole, split headings)
 * wait for `onReveal` so they play as the cover lifts instead of underneath it.
 *
 * The inline boot script in app/layout.tsx sets "pending" before first paint.
 */
type Callback = () => void;
let queue: Callback[] = [];

export function isIntroPending(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dataset.intro === 'pending';
}

export function setIntroPending(): void {
  document.documentElement.dataset.intro = 'pending';
}

export function markRevealed(): void {
  if (typeof document === 'undefined') return;
  delete document.documentElement.dataset.intro;
  const run = queue;
  queue = [];
  run.forEach((cb) => cb());
}

/** Runs `cb` now if nothing covers the page, otherwise when the cover starts lifting. Returns an unsubscribe. */
export function onReveal(cb: Callback): () => void {
  if (!isIntroPending()) {
    cb();
    return () => {};
  }
  queue.push(cb);
  return () => {
    queue = queue.filter((f) => f !== cb);
  };
}
