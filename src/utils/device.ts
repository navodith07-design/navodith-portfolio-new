// Single source of truth for "which experience should this device get?"
// Desktop = real mouse that can hover. Mobile/tablet = touch-first (coarse pointer, no hover).
// Evaluated once at load so desktop-only and mobile-only effects are never both set up.

const mq = (query: string) =>
  typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(query).matches
    : false;

/** True on phones/tablets (primary input is touch, no hover). */
export const IS_TOUCH_DEVICE: boolean =
  typeof window !== "undefined" &&
  (mq("(hover: none) and (pointer: coarse)") ||
    (!mq("(any-hover: hover)") && navigator.maxTouchPoints > 0));

/** True on laptops/desktops with a mouse or trackpad. */
export const IS_DESKTOP_POINTER: boolean = !IS_TOUCH_DEVICE;

/** Respect the OS "reduce motion" setting. */
export const PREFERS_REDUCED_MOTION: boolean = mq("(prefers-reduced-motion: reduce)");
