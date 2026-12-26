"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import { useBooking } from "@/components/providers/BookingProvider";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ToothIcon } from "@/components/ui/ToothIcon";
import { restorationCards, restorationMeta } from "@/data/restoration";

export function RestorationSection() {
  const { openBooking } = useBooking();
  const railRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncArrows = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    setCanScrollPrev(rail.scrollLeft > 4);
    setCanScrollNext(rail.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const frame = window.requestAnimationFrame(syncArrows);
    rail.addEventListener("scroll", syncArrows, { passive: true });
    window.addEventListener("resize", syncArrows);
    return () => {
      window.cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", syncArrows);
      window.removeEventListener("resize", syncArrows);
    };
  }, [syncArrows]);

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.querySelector<HTMLElement>("[data-restoration-card]");
    const step = (firstCard?.offsetWidth ?? 260) + 12;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    rail.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const consultCard = (cardTitle: string, cardId: string) => {
    openBooking({
      service: restorationMeta.bookingService,
      notes: restorationMeta.cardNoteTemplate.replace("{title}", cardTitle),
      source: `restorasi_card_${cardId}`,
    });
  };

  return (
    <section
      id="restorasi"
      aria-labelledby="restoration-title"
      className="restoration-section section-shell bg-surface"
    >
      <Reveal className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end lg:gap-10">
        <div>
          <Badge>{restorationMeta.eyebrow}</Badge>
          <h2
            id="restoration-title"
            className="type-h2 mt-3.5 max-w-[15em] text-ink sm:mt-4"
          >
            <span className="block">{restorationMeta.titlePrimary}</span>{" "}
            <span className="block text-muted">
              {restorationMeta.titleAccent}
            </span>
          </h2>
        </div>

        <div className="flex flex-col items-start gap-5 lg:items-end lg:gap-5 lg:pb-1">
          <p className="type-body-lg max-w-[44ch] text-body lg:text-right">
            {restorationMeta.description}
          </p>
          <div className="hidden items-center gap-2 lg:flex">
            <Button
              variant="icon-soft"
              size="md"
              aria-label={restorationMeta.scrollPrevLabel}
              disabled={!canScrollPrev}
              onClick={() => scrollRail(-1)}
              className="h-10 w-10 border border-line-subtle"
            >
              <ArrowLeft
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                strokeWidth={1.8}
              />
            </Button>
            <Button
              variant="icon-soft"
              size="md"
              aria-label={restorationMeta.scrollNextLabel}
              disabled={!canScrollNext}
              onClick={() => scrollRail(1)}
              className="h-10 w-10 border border-line-subtle"
            >
              <ArrowRight
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                strokeWidth={1.8}
              />
            </Button>
          </div>
        </div>
      </Reveal>

      <div
        ref={railRef}
        role="group"
        aria-roledescription="carousel"
        aria-label={restorationMeta.cardsAriaLabel}
        tabIndex={0}
        className="restoration-scroll -mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-6 pt-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:-mx-8 md:mt-7 md:px-8 lg:-mx-12 lg:px-12 xl:mt-8"
      >
        {restorationCards.map((card) => (
          <button
            key={card.id}
            type="button"
            data-restoration-card
            onClick={() => consultCard(card.title, card.id)}
            aria-label={`${restorationMeta.cardActionHint}: ${card.title}`}
            className="restoration-card group relative flex w-[76vw] max-w-[290px] shrink-0 snap-center flex-col rounded-[16px] border border-black/[0.035] bg-paper p-5 text-left shadow-[0_2px_10px_rgba(30,30,30,0.035)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink sm:w-[264px] lg:w-[256px] xl:w-[260px]"
          >
            <span className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-[11px] font-medium tabular-nums tracking-[0.06em] text-body">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-lime"
                />
                {card.number}
              </span>
              <span
                aria-hidden="true"
                className="restoration-card-arrow inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface text-ink"
              >
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 ease-brand group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </span>
            </span>
            <span className="mt-4 block min-h-[2.5em] text-[16px] font-medium leading-[1.25] tracking-[-0.015em] text-ink">
              {card.title}
            </span>
            <span className="mt-2.5 block text-[12.5px] leading-[1.6] text-body">
              {card.description}
            </span>
          </button>
        ))}
      </div>

      <p className="mt-1 flex items-center justify-center gap-1.5 text-[11.5px] text-body lg:hidden">
        <span>{restorationMeta.scrollHint}</span>
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
      </p>

      <div className="restoration-finale">
        <div
          className="restoration-watermark"
          aria-hidden="true"
          data-watermark
        >
          <span className="watermark-word">{restorationMeta.watermark}</span>
        </div>

        <div
          id="konsultasi"
          className="restoration-cta-wrap"
        >
          <div className="w-full max-w-[570px]">
            <div className="relative overflow-hidden rounded-[24px] bg-charcoal p-4 text-white shadow-bar sm:p-5 lg:flex lg:min-h-[72px] lg:items-center lg:gap-3.5 lg:rounded-full lg:py-[10px] lg:pl-3.5 lg:pr-[10px]">
              <div className="flex items-center gap-3.5 lg:min-w-0 lg:flex-1">
                <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-lime text-ink shadow-[0_8px_20px_rgba(196,234,111,0.22)]">
                  <ToothIcon className="h-[23px] w-[23px]" />
                </span>
                <p className="text-[13.5px] font-medium leading-[1.35] tracking-[-0.01em] text-white sm:text-[14px]">
                  <span className="block">{restorationMeta.ctaLineOne}</span>
                  <span className="block">{restorationMeta.ctaLineTwo}</span>
                </p>
              </div>

              <Button
                variant="primary-lime"
                size="md"
                fullWidth
                icon={
                  <Plus
                    aria-hidden="true"
                    className="h-4 w-4"
                    strokeWidth={2}
                  />
                }
                onClick={() =>
                  openBooking({
                    service: restorationMeta.bookingService,
                    source: "restorasi_total",
                  })
                }
                className="mt-4 h-12 lg:mt-0 lg:w-auto lg:shrink-0 lg:px-6"
              >
                {restorationMeta.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
