/**
 * Reference-counted page scroll lock shared by every modal/drawer.
 * Keeping one lock for all overlays prevents a closing dialog from unlocking
 * the page while a second dialog is still open.
 */
let lockCount = 0;

export const OVERLAY_EVENT = "nuva:overlaychange";

export function lockPageScroll(): void {
  if (typeof document === "undefined") return;
  lockCount += 1;
  if (lockCount > 1) return;

  document.documentElement.dataset.overlay = "open";
  document.documentElement.style.overflow = "hidden";
  window.dispatchEvent(
    new CustomEvent<{ open: boolean }>(OVERLAY_EVENT, { detail: { open: true } }),
  );
}

export function unlockPageScroll(): void {
  if (typeof document === "undefined") return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount > 0) return;

  delete document.documentElement.dataset.overlay;
  document.documentElement.style.overflow = "";
  window.dispatchEvent(
    new CustomEvent<{ open: boolean }>(OVERLAY_EVENT, { detail: { open: false } }),
  );
}

export function isPageScrollLocked(): boolean {
  return lockCount > 0;
}
