"use client";

import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { ServiceDetailModal } from "@/components/modals/ServiceDetailModal";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { services, servicesMeta, type Service } from "@/data/services";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/** Start on the middle service so the fan is balanced on first paint. */
const INITIAL_INDEX = 2;
const SWIPE_THRESHOLD = 42;

type CardStyle = CSSProperties & {
  "--offset": number;
  "--abs-offset": number;
};

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(INITIAL_INDEX);
  const [detailService, setDetailService] = useState<Service | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const dragStart = useRef<{ x: number; y: number; pointerId: number } | null>(
    null,
  );
  const dragMoved = useRef(false);

  const goTo = useCallback(
    (nextIndex: number, method: "arrow" | "dot" | "swipe") => {
      const clamped = Math.min(
        services.length - 1,
        Math.max(0, nextIndex),
      );
      if (clamped === activeIndex) return;

      setActiveIndex(clamped);
      trackEvent("service_carousel_interact", {
        action: method,
        index: clamped,
        service: services[clamped].id,
      });
    },
    [activeIndex],
  );

  const openDetail = (service: Service, index: number) => {
    trackEvent("service_carousel_interact", {
      action: "open_detail",
      index,
      service: service.id,
    });
    setDetailService(service);
    setDetailOpen(true);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
    dragMoved.current = false;
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      dragMoved.current = true;
    }
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) return;
    dragStart.current = null;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (
      Math.abs(dx) >= SWIPE_THRESHOLD &&
      Math.abs(dx) > Math.abs(dy) * 1.15
    ) {
      dragMoved.current = true;
      goTo(activeIndex + (dx < 0 ? 1 : -1), "swipe");
    }
  };

  const handleStageClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!dragMoved.current) return;
    event.preventDefault();
    event.stopPropagation();
    dragMoved.current = false;
  };

  const liveMessage = servicesMeta.slideTemplate
    .replace("{index}", String(activeIndex + 1))
    .replace("{total}", String(services.length))
    .replace("{title}", services[activeIndex].title);

  return (
    <section
      id="layanan"
      aria-labelledby="services-title"
      className="services-section section-shell bg-surface px-5 md:px-8 lg:px-12"
    >
      <Reveal className="mx-auto flex max-w-[680px] flex-col items-center text-center">
        <Badge>{servicesMeta.eyebrow}</Badge>
        <h2
          id="services-title"
          className="type-h2 mt-3.5 text-ink sm:mt-4"
        >
          {servicesMeta.title}
        </h2>
        <div className="mt-4 flex items-center gap-2 sm:mt-5">
          <Button
            variant="icon-lime"
            size="md"
            aria-label={servicesMeta.prevLabel}
            disabled={activeIndex === 0}
            onClick={() => goTo(activeIndex - 1, "arrow")}
            className="h-10 w-10 disabled:opacity-100"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-[18px] w-[18px]"
              strokeWidth={1.8}
            />
          </Button>
          <Button
            variant="icon-lime"
            size="md"
            aria-label={servicesMeta.nextLabel}
            disabled={activeIndex === services.length - 1}
            onClick={() => goTo(activeIndex + 1, "arrow")}
            className="h-10 w-10 disabled:opacity-100"
          >
            <ArrowRight
              aria-hidden="true"
              className="h-[18px] w-[18px]"
              strokeWidth={1.8}
            />
          </Button>
        </div>
        <p className="sr-only">{servicesMeta.instructions}</p>
      </Reveal>

      <div
        className="services-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label={servicesMeta.carouselLabel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={() => {
          dragStart.current = null;
        }}
        onClickCapture={handleStageClickCapture}
      >
        {services.map((service, index) => {
          const offset = index - activeIndex;
          const isActive = offset === 0;
          const style: CardStyle = {
            "--offset": offset,
            "--abs-offset": Math.abs(offset),
          };

          return (
            <div
              key={service.id}
              className="service-card"
              data-offset={offset}
              data-active={isActive ? "true" : "false"}
              style={style}
              aria-hidden={isActive ? undefined : true}
            >
              <button
                type="button"
                className="service-card-inner"
                tabIndex={isActive ? 0 : -1}
                aria-label={`${service.title} — ${service.cardSubtitle}`}
                onClick={() => openDetail(service, index)}
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 639px) 72vw, (max-width: 1023px) 300px, 334px"
                  className="service-card-media object-cover"
                  draggable={false}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.34)_0%,rgba(10,10,10,0)_34%,rgba(10,10,10,0)_58%,rgba(10,10,10,0.46)_100%)]"
                />

                <span className="absolute inset-x-3 top-3 flex items-center gap-2.5 rounded-[16px] border border-white/15 bg-[color:var(--color-glass-dark-bg)] py-2.5 pl-3.5 pr-3 backdrop-blur-[10px]">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium leading-tight tracking-[-0.01em] text-white sm:text-[14px]">
                      {service.cardTitle}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-[11px] leading-tight text-white/80 sm:line-clamp-1">
                      {service.cardSubtitle}
                    </span>
                  </span>
                  <span className="service-card-arrow" aria-hidden="true">
                    <ArrowUpRight
                      className="h-[17px] w-[17px]"
                      strokeWidth={1.8}
                    />
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/40 py-1.5 pl-1.5 pr-3 text-[11px] font-medium leading-none text-white backdrop-blur-md"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-lime text-[10px] font-semibold tabular-nums text-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {service.category}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="relative z-30 mt-2 flex items-center justify-center gap-1.5">
        {services.map((service, index) => {
          const isActive = index === activeIndex;
          const label =
            servicesMeta.dotLabelTemplate
              .replace("{index}", String(index + 1))
              .replace("{title}", service.title) +
            (isActive ? servicesMeta.dotLabelCurrentSuffix : "");

          return (
            <button
              key={service.id}
              type="button"
              aria-label={label}
              aria-current={isActive ? "true" : undefined}
              onClick={() => goTo(index, "dot")}
              className={cn(
                "-my-2 flex h-6 items-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block h-1.5 rounded-full transition-[width,background-color] duration-300 ease-brand",
                  isActive
                    ? "w-6 bg-ink"
                    : "w-1.5 bg-ink/20 hover:bg-ink/45",
                )}
              />
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </p>

      <ServiceDetailModal
        service={detailService}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
      />
    </section>
  );
}
