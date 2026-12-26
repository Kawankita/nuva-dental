"use client";

import { Check, Clock, Plus, X } from "lucide-react";

import { useBooking } from "@/components/providers/BookingProvider";
import { Badge } from "@/components/ui/Badge";
import { buttonClassName } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { technologyMeta, type ImplantMethod } from "@/data/technology";

type MethodDetailModalProps = {
  method: ImplantMethod | null;
  open: boolean;
  onClose: () => void;
};

export function MethodDetailModal({
  method,
  open,
  onClose,
}: MethodDetailModalProps) {
  const { openBooking } = useBooking();

  const handleConsult = () => {
    if (!method) return;
    onClose();
    openBooking({
      service: method.title,
      notes: technologyMeta.bookingNoteTemplate.replace("{title}", method.title),
      source: "tech_detail",
    });
  };

  return (
    <Modal
      open={open && Boolean(method)}
      onClose={onClose}
      variant="sheet"
      size="lg"
      labelledBy="method-detail-title"
      describedBy="method-detail-desc"
      className="sm:max-w-[720px]"
    >
      {method ? (
        <div className="relative p-5 sm:p-7 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Badge>{technologyMeta.detailEyebrow}</Badge>
              <h2
                id="method-detail-title"
                className="type-h2 mt-3 text-[24px] leading-[1.12] sm:text-[30px] md:text-[34px]"
              >
                {method.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={technologyMeta.closeLabel}
              className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-surface text-ink transition-[background-color,transform] duration-200 ease-subtle hover:scale-105 hover:bg-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-95"
            >
              <X aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </button>
          </div>

          <p
            id="method-detail-desc"
            className="type-body mt-3 max-w-[62ch] text-body"
          >
            {method.shortDescription}
          </p>

          <div className="mt-6 rounded-[18px] bg-surface p-5 sm:p-6">
            <h3 className="text-[11.5px] font-medium tracking-[0.01em] text-body">
              {technologyMeta.processLabel}
            </h3>
            <div className="mt-3 space-y-3">
              {method.detail.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="text-[13.5px] leading-[1.65] text-ink/85"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <div className="rounded-[18px] border border-line-subtle bg-paper p-5">
              <h3 className="text-[13px] font-medium tracking-[-0.01em] text-ink">
                {technologyMeta.detailIndicationsTitle}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {method.indications.map((item) => (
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

            <div className="rounded-[18px] bg-ink p-5 text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-lime text-ink">
                <Clock
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  strokeWidth={1.8}
                />
              </span>
              <p className="mt-3.5 text-[11.5px] font-medium leading-none text-white/70">
                {technologyMeta.durationLabel}
              </p>
              <p className="mt-1.5 text-[21px] font-medium leading-tight tracking-[-0.02em] text-white">
                {method.duration}
              </p>
              <p className="mt-2 text-[12px] leading-[1.55] text-white/70">
                {method.durationNote}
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
            {technologyMeta.ctaLabel}
            <Plus aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      ) : null}
    </Modal>
  );
}
