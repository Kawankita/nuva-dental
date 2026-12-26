export const SCROLL_TO_EVENT = "nuva:scrollto";

export type ScrollToDetail = {
  hash: string;
};

/**
 * Asks the smooth-scroll controller (or the native fallback when reduced motion
 * is active) to scroll to an in-page hash. Used by overlays that close before
 * navigating, because their scroll lock would otherwise swallow the click.
 */
export function requestScrollTo(hash: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ScrollToDetail>(SCROLL_TO_EVENT, { detail: { hash } }),
  );
}
