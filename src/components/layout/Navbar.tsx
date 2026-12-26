"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, Plus, X } from "lucide-react";

import { useBooking } from "@/components/providers/BookingProvider";
import { Button, buttonClassName } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ToothIcon } from "@/components/ui/ToothIcon";
import { siteConfig } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { requestScrollTo } from "@/lib/scroll-to";

const { ui, contact, hero, navLinks } = siteConfig;

function trackPhoneClick(source: string) {
  trackEvent("phone_or_whatsapp_click", {
    channel: "phone",
    section_source: source,
  });
}

function BrandMark({
  tone,
  size = "md",
}: {
  tone: "light" | "dark";
  size?: "sm" | "md";
}) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-lime text-ink",
          size === "md" ? "h-8 w-8" : "h-7 w-7",
        )}
      >
        <ToothIcon
          className={size === "md" ? "h-[18px] w-[18px]" : "h-4 w-4"}
        />
      </span>
      <span
        className={cn(
          "font-medium tracking-[-0.025em]",
          size === "md" ? "text-[17px]" : "text-[16px]",
          tone === "light" ? "text-white" : "text-ink",
        )}
      >
        {siteConfig.name}
      </span>
    </span>
  );
}

export function Navbar() {
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll-aware state: transparent over the top of the hero, glass after scrolling.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    const frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  const handleDrawerNavigate = (hash: string) => {
    setMenuOpen(false);
    window.setTimeout(() => requestScrollTo(hash), 90);
  };

  const handleDrawerBooking = () => {
    setMenuOpen(false);
    openBooking({ source: "mobile_drawer" });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="page-shell">
        {/* Desktop — transparent over the hero, floating glass pill once scrolled */}
        <div className="pointer-events-auto hidden px-4 pt-7 lg:block">
          <div
            className={cn(
              "flex h-[60px] items-center justify-between rounded-full border pl-5 pr-2.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-brand",
              scrolled
                ? "border-white/60 bg-white/70 shadow-float backdrop-blur-xl"
                : "border-transparent bg-transparent",
            )}
          >
            <a
              href="#beranda"
              aria-label={ui.homeLabel}
              className="rounded-full transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <BrandMark tone={scrolled ? "dark" : "light"} />
            </a>

            <nav aria-label={ui.primaryNavLabel} className="flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-[13px] leading-none transition-colors duration-200",
                    scrolled
                      ? "text-ink/75 hover:bg-ink/5 hover:text-ink"
                      : "text-white/85 hover:bg-white/15 hover:text-white",
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                variant="glass-pill"
                size="sm"
                icon={
                  <Plus
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    strokeWidth={2}
                  />
                }
                onClick={() => openBooking({ source: "navbar_desktop" })}
                className="h-[38px] gap-1.5 px-4 text-[13px] shadow-[0_6px_18px_rgba(30,30,30,0.10)]"
              >
                {ui.bookLabel}
              </Button>
              <a
                href={contact.phoneHref}
                aria-label={ui.callClinic}
                onClick={() => trackPhoneClick("navbar_desktop")}
                className={buttonClassName({
                  variant: "icon-lime",
                  size: "md",
                  className: "h-[38px] w-[38px]",
                })}
              >
                <Phone
                  aria-hidden="true"
                  className="h-[17px] w-[17px]"
                  strokeWidth={1.8}
                />
              </a>
            </div>
          </div>
        </div>

        {/* Mobile — floating white pill pinned to the top of the viewport */}
        <div className="pointer-events-auto px-3 pt-5 lg:hidden">
          <div
            className={cn(
              "flex h-[52px] items-center justify-between rounded-full border border-white/70 bg-paper/95 pl-4 pr-1.5 backdrop-blur-md transition-shadow duration-300",
              scrolled ? "shadow-lift" : "shadow-float",
            )}
          >
            <a
              href="#beranda"
              aria-label={ui.homeLabel}
              className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <BrandMark tone="dark" size="sm" />
            </a>
            <div className="flex items-center gap-1.5">
              <a
                href={contact.phoneHref}
                aria-label={ui.callClinic}
                onClick={() => trackPhoneClick("navbar_mobile")}
                className={buttonClassName({
                  variant: "icon-lime",
                  size: "md",
                  className: "h-[38px] w-[38px]",
                })}
              >
                <Phone
                  aria-hidden="true"
                  className="h-4 w-4"
                  strokeWidth={1.9}
                />
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label={ui.openMenu}
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full bg-surface text-ink transition-[background-color,transform] duration-200 ease-subtle hover:bg-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-95"
              >
                <Menu
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  strokeWidth={1.8}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile slide-over drawer */}
      <Modal
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        variant="drawer"
        labelledBy="mobile-menu-title"
        className="bg-paper"
      >
        <div
          id="mobile-menu"
          className="flex min-h-full flex-col bg-paper px-6 pb-8 pt-5"
        >
          <div className="flex items-center justify-between gap-3">
            <p
              id="mobile-menu-title"
              className="flex items-center gap-2.5 text-[17px] font-medium tracking-[-0.025em] text-ink"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime text-ink">
                <ToothIcon className="h-[18px] w-[18px]" />
              </span>
              {siteConfig.name}
            </p>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={ui.closeMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink transition-[background-color,transform] duration-200 ease-subtle hover:bg-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-95"
            >
              <X
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                strokeWidth={1.8}
              />
            </button>
          </div>

          <p className="mt-7 text-[11px] font-medium tracking-[0.01em] text-body">
            {siteConfig.tagline}
          </p>

          <nav aria-label={ui.mobileNavLabel} className="mt-2.5">
            <ul className="divide-y divide-line-subtle border-y border-line-subtle">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleDrawerNavigate(link.href)}
                    className="group flex w-full items-center justify-between gap-4 py-4 text-left text-[22px] font-medium tracking-[-0.025em] text-ink transition-colors duration-200 hover:text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    {link.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 text-body transition-transform duration-200 ease-subtle group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.7}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-7">
            <Button
              variant="primary-lime"
              size="lg"
              fullWidth
              icon={
                <Plus
                  aria-hidden="true"
                  className="h-4 w-4"
                  strokeWidth={2}
                />
              }
              onClick={handleDrawerBooking}
            >
              {hero.ctaLabel}
            </Button>
            <p className="mt-3 text-center text-[11.5px] leading-relaxed text-body">
              {ui.drawerNote}
            </p>
          </div>

          <div className="mt-auto pt-8">
            <a
              href={contact.phoneHref}
              onClick={() => trackPhoneClick("mobile_drawer")}
              className="flex items-center gap-3 rounded-[16px] bg-surface p-3.5 transition-colors duration-200 hover:bg-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-lime text-ink">
                <Phone
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  strokeWidth={1.8}
                />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[11px] leading-tight text-body">
                  {ui.phoneLabel}
                </span>
                <span className="mt-0.5 truncate text-[14px] font-medium leading-tight text-ink">
                  {contact.phoneDisplay}
                </span>
              </span>
            </a>

            <dl className="mt-4 space-y-2">
              {contact.hours.map((slot) => (
                <div
                  key={slot.days}
                  className="flex items-center justify-between gap-3 text-[11.5px] leading-snug"
                >
                  <dt className="text-body">{slot.days}</dt>
                  <dd className="text-right font-medium text-ink">{slot.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Modal>
    </header>
  );
}
