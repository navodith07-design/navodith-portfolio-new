// Preload only what is visible on the first screen (the hero portrait + web fonts).
// Everything below the fold (project covers, hover videos, scroll video) now loads
// lazily as the visitor scrolls, so the loader no longer waits for ~100 MB of media.

import navoImg from "../navo.webp";

const CRITICAL_IMAGES = [navoImg];

/** Hard ceiling: never keep the visitor on the loader longer than this, even on slow networks. */
export const PRELOAD_TIMEOUT_MS = 2500;

export function preloadAllAssets(onProgress: (percent: number) => void): Promise<void> {
  const tasks: Promise<void>[] = [];

  CRITICAL_IMAGES.forEach((src) => {
    tasks.push(
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          // decode() avoids a jank frame when the hero image first paints
          (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).finally(() => resolve());
        };
        img.onerror = () => resolve();
        img.src = src;
      })
    );
  });

  if (typeof document !== "undefined" && (document as any).fonts?.ready) {
    tasks.push((document as any).fonts.ready.then(() => {}).catch(() => {}));
  }

  let done = 0;
  const total = tasks.length;
  const tracked = tasks.map((t) =>
    t.then(() => {
      done++;
      onProgress(Math.round((done / total) * 100));
    })
  );

  const timeout = new Promise<void>((resolve) => setTimeout(resolve, PRELOAD_TIMEOUT_MS));
  return Promise.race([Promise.all(tracked).then(() => {}), timeout]);
}
