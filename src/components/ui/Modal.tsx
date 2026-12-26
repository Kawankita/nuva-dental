"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/cn";
import {
  isPageScrollLocked,
  lockPageScroll,
  unlockPageScroll,
} from "@/lib/scroll-lock";

type ModalVariant = "dialog" | "drawer" | "sheet";
type ModalSize = "sm" | "md" | "lg" | "xl";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  labelledBy?: string;
  describedBy?: string;
  /** dialog = centered card, sheet = bottom sheet on mobile / card on desktop, drawer = side panel */
  variant?: ModalVariant;
  size?: ModalSize;
  className?: string;
  closeOnOverlayClick?: boolean;
}

const sizeClasses: Record<ModalSize, string> = {
  sm: "max-w-[430px]",
  md: "max-w-[560px]",
  lg: "max-w-[740px]",
  xl: "max-w-[860px]",
};

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function getFocusable(panel: HTMLElement): HTMLElement[] {
  return Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) =>
      element.offsetParent !== null &&
      element.getAttribute("aria-hidden") !== "true" &&
      !element.hasAttribute("data-focus-skip"),
  );
}

/**
 * Accessible dialog / drawer / bottom-sheet shell.
 * Mounts only while open: focus trap, Esc to close, overlay click,
 * scroll lock (shared with Lenis) and focus restoration on unmount.
 */
export function Modal(props: ModalProps) {
  if (!props.open) return null;
  return <ModalPanel {...props} />;
}

function ModalPanel({
  onClose,
  children,
  labelledBy,
  describedBy,
  variant = "dialog",
  size = "md",
  className,
  closeOnOverlayClick = true,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Reference-counted scroll lock shared by every overlay (and Lenis).
  useEffect(() => {
    lockPageScroll();
    return () => unlockPageScroll();
  }, []);

  // Initial focus, focus trap, Esc handling and focus restoration.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const activeElement = document.activeElement;
    const previous =
      activeElement instanceof HTMLElement && activeElement !== document.body
        ? activeElement
        : null;

    const focusTimer = window.setTimeout(() => {
      const preferred = panel.querySelector<HTMLElement>("[data-autofocus]");
      (preferred ?? panel).focus({ preventScroll: true });
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable(panel);
      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (event.shiftKey) {
        if (current === first || current === panel || !panel.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || current === panel || !panel.contains(current)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown, true);

      // When one dialog hands over to another (e.g. detail → booking), keep focus
      // in the newly opened dialog instead of pulling it back to the page.
      window.setTimeout(() => {
        if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
        if (previous && document.contains(previous)) {
          previous.focus({ preventScroll: true });
        }
      }, 0);
    };
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[100] overflow-hidden",
      )}
    >
      <div
        className="modal-overlay"
        aria-hidden="true"
        onClick={() => {
          if (closeOnOverlayClick) onCloseRef.current();
        }}
      />
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-[101]",
          variant === "dialog" && "flex items-center justify-center p-3 sm:p-5 md:p-6",
          variant === "sheet" &&
            "flex items-end justify-center sm:items-center sm:p-5 md:p-6",
        )}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          tabIndex={-1}
          className={cn(
            "pointer-events-auto relative bg-paper shadow-modal outline-none",
            variant === "dialog" &&
              cn(
                "modal-dialog-panel max-h-[92dvh] w-full overflow-y-auto rounded-[24px]",
                sizeClasses[size],
              ),
            variant === "sheet" &&
              cn(
                "modal-dialog-panel max-h-[90dvh] w-full overflow-y-auto rounded-t-[28px] sm:rounded-[24px]",
                sizeClasses[size],
              ),
            variant === "drawer" &&
              "modal-drawer-panel fixed right-0 top-0 h-[100dvh] w-[min(380px,90vw)] overflow-y-auto rounded-l-[28px]",
            className,
          )}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export { isPageScrollLocked };
