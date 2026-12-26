"use client";

import { useEffect } from "react";
import Lenis from "lenis";

import { OVERLAY_EVENT, isPageScrollLocked } from "@/lib/scroll-lock";
import { SCROLL_TO_EVENT, type ScrollToDetail } from "@/lib/scroll-to";

function resolveHash(hash: string): string {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/**
 * Lenis smooth scrolling.
 * - Automatically disabled when `prefers-reduced-motion: reduce` is active
 *   (native scrolling + CSS smooth behaviour takes over).
 * - Stops while any overlay is open and resumes afterwards.
 * - Handles in-page anchor clicks so they glide instead of fighting Lenis.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const syncOverlay = () => {
      if (!lenis) return;
      if (isPageScrollLocked()) lenis.stop();
      else lenis.start();
    };

    const attemptScroll = (
      hash: string,
      attempt: number,
      updateHistory: boolean,
    ) => {
      if (isPageScrollLocked() && attempt < 12) {
        window.setTimeout(
          () => attemptScroll(hash, attempt + 1, updateHistory),
          60,
        );
        return;
      }

      const id = resolveHash(hash);
      const target = document.getElementById(id);
      if (!target) return;

      if (lenis) {
        lenis.scrollTo(target, { duration: 1.05 });
      } else {
        target.scrollIntoView({
          behavior: reduceQuery.matches ? "auto" : "smooth",
          block: "start",
        });
      }

      if (updateHistory) {
        window.history.pushState(null, "", `#${id}`);
      }
    };

    const onDocumentClick = (event: MouseEvent) => {
      if (!lenis) return;
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const origin = event.target instanceof Element ? event.target : null;
      const anchor = origin?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.getElementById(resolveHash(href));
      if (!target) return;

      event.preventDefault();
      attemptScroll(href, 0, true);

      if (anchor.hasAttribute("data-skip-link")) {
        target.focus({ preventScroll: true });
      }
    };

    const onScrollRequest = (event: Event) => {
      const detail = (event as CustomEvent<ScrollToDetail>).detail;
      if (!detail?.hash) return;
      attemptScroll(detail.hash, 0, false);
    };

    const setup = () => {
      if (lenis) return;
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        autoRaf: true,
      });
      document.addEventListener("click", onDocumentClick);
      window.addEventListener(SCROLL_TO_EVENT, onScrollRequest);
      window.addEventListener(OVERLAY_EVENT, syncOverlay);
      if (isPageScrollLocked()) lenis.stop();
    };

    const teardown = () => {
      document.removeEventListener("click", onDocumentClick);
      window.removeEventListener(SCROLL_TO_EVENT, onScrollRequest);
      window.removeEventListener(OVERLAY_EVENT, syncOverlay);
      lenis?.destroy();
      lenis = null;
    };

    const applyPreference = () => {
      if (reduceQuery.matches) teardown();
      else setup();
    };

    applyPreference();
    reduceQuery.addEventListener("change", applyPreference);

    return () => {
      reduceQuery.removeEventListener("change", applyPreference);
      teardown();
    };
  }, []);

  return null;
}
