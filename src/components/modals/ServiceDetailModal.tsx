"use client";

import Image from "next/image";
import { Check, Clock, Plus, X } from "lucide-react";

import { useBooking } from "@/components/providers/BookingProvider";
import { Badge } from "@/components/ui/Badge";
import { buttonClassName } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { servicesMeta, type Service } from "@/data/services";

type ServiceDetailModalProps = {
  service: Service | null;
  open: boolean;
  onClose: () => void;
};

export function ServiceDetailModal({
  service,
  open,
  onClose,
}: ServiceDetailModalProps) {
  const { openBooking } = useBooking();

  const handleConsult = () => {
    if (!service) return;
    onClose();
    openBooking({
      service: service.title,
      notes: servicesMeta.bookingNoteTemplate.replace("{title}", service.title),
      source: "service_detail",
    });
  };

  return (
    <Modal
      open={open && Boolean(service)}
      onClose={onClose}
      variant="sheet"
      size="lg"
      labelledBy="service-detail-title"
      describedBy="service-detail-desc"
      className="sm:max-w-[740px]"
    >
      {service ? (
        <div>
          <div className="relative h-[180px] overflow-hidden rounded-t-[28px] sm:h-[220px] sm:rounded-t-[24px] md:h-[236px]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 740px) 100vw, 740px"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,12,0.42)_0%,rgba(12,12,12,0.08)_42%,rgba(12,12,12,0.72)_100%)]"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label={servicesMeta.closeLabel}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/85 text-ink shadow-float backdrop-blur-md transition-[background-color,transform] duration-200 ease-subtle hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-95"
            >
              <X aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </button>
            <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-2.5 p-5 sm:p-6">
              <Badge className="bg-white/90 text-ink">
                {servicesMeta.detailEyebrow}
              </Badge>
              <span className="inline-flex items-center rounded-full bg-lime px-3 py-1.5 text-[11px] font-medium leading-none text-ink">
                {service.category}
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-7 md:p-8">
            <h2
              id="service-detail-title"
              className="type-h2 text-[24px] leading-[1.12] sm:text-[30px] md:text-[34px]"
            >
              {service.title}
            </h2>
            <p
              id="service-detail-desc"
              className="type-body mt-3 max-w-[62ch] text-body"
            >
              {service.description}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
              <div className="rounded-[18px] bg-surface p-5">
                <h3 className="text-[13px] font-medium tracking-[-0.01em] text-ink">
                  {servicesMeta.indicationsTitle}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {service.indications.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-body"
                    >
                      <span className="mt-px inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                        <Check
                          aria-hidden="true"
                          className="h-3 w-3"
                          strokeWidth={2.2}
                        />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[18px] border border-line-subtle bg-paper p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-lime text-ink">
                  <Clock
                    aria-hidden="true"
                    className="h-[18px] w-[18px]"
                    strokeWidth={1.8}
                  />
                </span>
                <p className="mt-3.5 text-[11.5px] font-medium leading-none text-body">
                  {servicesMeta.durationLabel}
                </p>
                <p className="mt-1.5 text-[22px] font-medium leading-tight tracking-[-0.02em] text-ink">
                  {service.duration}
                </p>
                <p className="mt-2 text-[12px] leading-[1.55] text-body">
                  {service.durationNote}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConsult}
              className={buttonClassName({
                variant: "primary-lime",
                size: "lg",
                fullWidth: true,
                className: "mt-6 min-h-[52px]",
              })}
            >
              {servicesMeta.ctaLabel}
              <Plus
                aria-hidden="true"
                className="h-4 w-4"
                strokeWidth={2}
              />
            </button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
