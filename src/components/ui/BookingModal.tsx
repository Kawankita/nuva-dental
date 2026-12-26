"use client";

import Link from "next/link";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  ChevronDown,
  LoaderCircle,
  MessageCircle,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";

import {
  bookingCopy,
  bookingServices,
  contactTimes,
  defaultBookingService,
} from "@/data/booking";
import { siteConfig } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import {
  bookingSchema,
  buildFallbackWhatsappUrl,
  formatWhatsapp,
  type BookingFormValues,
} from "@/lib/booking-schema";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { ToothIcon } from "@/components/ui/ToothIcon";

type BookingModalProps = {
  open: boolean;
  onClose: () => void;
  defaultService: string;
  defaultNotes?: string;
  source: string;
};

type SuccessSummary = {
  eyebrow: string;
  fullName: string;
  service: string;
  phone: string;
  contactTime: string;
  notes?: string;
  whatsappUrl: string;
};

type ApiResponse =
  | { ok: true; whatsappUrl: string; message?: string }
  | { ok: false; message?: string; fieldErrors?: Record<string, string[]> };

const successButtonClass =
  "type-button inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-lime px-6 text-ink transition-[background-color,box-shadow,transform] duration-200 ease-subtle hover:-translate-y-px hover:bg-lime-hover hover:shadow-lime active:translate-y-0 active:bg-lime-active focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink";

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 text-[12px] font-medium leading-snug text-ink"
    >
      <AlertCircle
        aria-hidden="true"
        className="mt-px h-3.5 w-3.5 shrink-0"
        strokeWidth={1.9}
      />
      <span>{message}</span>
    </p>
  );
}

export function BookingModal({
  open,
  onClose,
  defaultService,
  defaultNotes,
  source,
}: BookingModalProps) {
  const [success, setSuccess] = useState<SuccessSummary | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      whatsapp: "",
      service: bookingServices.includes(defaultService)
        ? defaultService
        : defaultBookingService,
      contactTime: "Pagi",
      notes: defaultNotes ?? "",
      website: "",
    },
  });

  const notesValue = useWatch({ control, name: "notes" }) ?? "";
  const selectedTime = useWatch({ control, name: "contactTime" });

  const onSubmit = async (values: BookingFormValues) => {
    setServerError(null);
    setFallbackUrl(null);

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as
        | ApiResponse
        | null;

      if (!response.ok || !payload || payload.ok !== true) {
        setServerError(
          payload && "message" in payload && payload.message
            ? payload.message
            : bookingCopy.validation.network,
        );
        setFallbackUrl(buildFallbackWhatsappUrl(values));
        return;
      }

      trackEvent("booking_form_submit", {
        section_source: source,
        service: values.service,
        contact_time: values.contactTime,
      });

      setSuccess({
        eyebrow: bookingCopy.success.eyebrow,
        fullName: values.fullName.trim(),
        service: values.service,
        phone: formatWhatsapp(values.whatsapp),
        contactTime: values.contactTime,
        notes: values.notes?.trim() || undefined,
        whatsappUrl: payload.whatsappUrl,
      });
    } catch {
      setServerError(bookingCopy.validation.network);
      setFallbackUrl(buildFallbackWhatsappUrl(values));
    }
  };

  const closeButton = (
    <button
      type="button"
      onClick={onClose}
      aria-label={siteConfig.ui.closeModal}
      className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink transition-[background-color,transform] duration-200 ease-subtle hover:scale-105 hover:bg-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <X aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
    </button>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="booking-modal-title"
      describedBy={success ? "booking-success-desc" : "booking-modal-desc"}
      size="xl"
      className="md:max-w-[860px] md:overflow-hidden"
    >
      {success ? (
        <div className="relative p-6 sm:p-9 md:p-10">
          {closeButton}
          <div className="mx-auto flex max-w-[570px] flex-col items-center text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime text-ink">
              <Check aria-hidden="true" className="h-7 w-7" strokeWidth={1.9} />
            </span>
            <p className="type-badge mt-5 inline-flex items-center rounded-full bg-chip px-3 py-1.5 text-body">
              {success.eyebrow}
            </p>
            <h2
              id="booking-modal-title"
              className="type-h2 mt-3 text-[28px] leading-[1.12] md:text-[34px]"
            >
              {bookingCopy.success.titleTemplate.replace(
                "{name}",
                success.fullName.split(" ")[0] ?? success.fullName,
              )}
            </h2>
            <p
              id="booking-success-desc"
              className="type-body mt-3 max-w-[46ch] text-body"
            >
              {bookingCopy.success.body}
            </p>

            <dl className="mt-6 grid w-full gap-3 rounded-[20px] bg-surface p-5 text-left sm:p-6">
              {[
                [bookingCopy.success.summary.name, success.fullName],
                [bookingCopy.success.summary.service, success.service],
                [bookingCopy.success.summary.phone, success.phone],
                [bookingCopy.success.summary.time, success.contactTime],
                ...(success.notes
                  ? [[bookingCopy.success.summary.notes, success.notes] as const]
                  : []),
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 border-b border-line-subtle pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                  <dt className="shrink-0 text-[12px] leading-5 text-body">
                    {label}
                  </dt>
                  <dd className="break-words text-[13px] font-medium leading-5 text-ink sm:text-right">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={success.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("phone_or_whatsapp_click", {
                  channel: "whatsapp",
                  section_source: source,
                  stage: "booking_success",
                })
              }
              className={cn(successButtonClass, "mt-6")}
            >
              <MessageCircle
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                strokeWidth={1.8}
              />
              {bookingCopy.success.primaryCta}
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4"
                strokeWidth={1.9}
              />
            </a>
            <p className="type-small mt-3 max-w-[44ch] text-body">
              {bookingCopy.success.note}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="type-button mt-4 rounded-full px-4 py-2 text-ink underline-offset-4 transition-colors duration-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {bookingCopy.success.secondaryCta}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-[255px_minmax(0,1fr)]">
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-ink p-8 text-inverse md:flex">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full opacity-80 blur-[46px]"
              style={{ backgroundImage: "var(--glow-lime-radial)" }}
            />
            <div className="relative z-10">
              <p className="type-badge inline-flex items-center gap-2 text-hero-muted">
                <span className="inline-block h-2 w-2 rounded-full bg-lime" />
                {bookingCopy.eyebrow}
              </p>
              <p className="mt-7 text-[25px] font-medium leading-[1.16] tracking-[-0.025em] text-inverse">
                {bookingCopy.sidebar.title}
              </p>
              <p className="mt-4 text-[13px] leading-[1.55] text-inverse/70">
                {bookingCopy.sidebar.text}
              </p>
            </div>

            <ul className="relative z-10 mt-10 space-y-3">
              {bookingCopy.sidebar.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-[13px] leading-[1.4] text-inverse/90"
                >
                  <span className="mt-px inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                    <Check aria-hidden="true" className="h-3 w-3" strokeWidth={2.2} />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="relative z-10 mt-10 flex items-center gap-2.5 border-t border-white/10 pt-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-lime text-ink">
                <ToothIcon className="h-[18px] w-[18px]" />
              </span>
              <span className="text-[15px] font-medium tracking-[-0.02em] text-inverse">
                {siteConfig.name}
              </span>
            </div>
          </aside>

          <div className="relative p-6 sm:p-8 md:p-9">
            {closeButton}

            <Badge className="md:hidden">{bookingCopy.eyebrow}</Badge>
            <h2
              id="booking-modal-title"
              className="type-h2 mt-3 max-w-[15ch] pr-8 text-[26px] leading-[1.14] md:mt-0 md:text-[31px]"
            >
              {bookingCopy.title}
            </h2>
            <p
              id="booking-modal-desc"
              className="type-small mt-2.5 max-w-[48ch] text-[13px] text-body"
            >
              {bookingCopy.intro}
            </p>

            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className="mt-5 space-y-4"
            >
              {/* Honeypot field — hidden from people and assistive tech */}
              <input
                {...register("website")}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                data-focus-skip
                className="hidden"
              />

              <div className="grid gap-4 min-[560px]:grid-cols-2">
                <div>
                  <label htmlFor="booking-name" className="field-label">
                    {bookingCopy.fields.fullName.label}
                    <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    autoComplete={bookingCopy.fields.fullName.autoComplete}
                    placeholder={bookingCopy.fields.fullName.placeholder}
                    aria-invalid={errors.fullName ? "true" : undefined}
                    aria-describedby={
                      errors.fullName ? "booking-name-error" : undefined
                    }
                    data-autofocus
                    className="field-input mt-1.5"
                    {...register("fullName")}
                  />
                  <FieldError
                    id="booking-name-error"
                    message={errors.fullName?.message}
                  />
                </div>

                <div>
                  <label htmlFor="booking-whatsapp" className="field-label">
                    {bookingCopy.fields.whatsapp.label}
                    <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="booking-whatsapp"
                    type="tel"
                    inputMode="tel"
                    autoComplete={bookingCopy.fields.whatsapp.autoComplete}
                    placeholder={bookingCopy.fields.whatsapp.placeholder}
                    aria-invalid={errors.whatsapp ? "true" : undefined}
                    aria-describedby={
                      errors.whatsapp
                        ? "booking-whatsapp-error"
                        : "booking-whatsapp-hint"
                    }
                    className="field-input mt-1.5"
                    {...register("whatsapp")}
                  />
                  {errors.whatsapp ? (
                    <FieldError
                      id="booking-whatsapp-error"
                      message={errors.whatsapp.message}
                    />
                  ) : (
                    <p
                      id="booking-whatsapp-hint"
                      className="mt-1.5 text-[11.5px] leading-snug text-body"
                    >
                      {bookingCopy.fields.whatsapp.hint}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="booking-service" className="field-label">
                  {bookingCopy.fields.service.label}
                  <span aria-hidden="true">*</span>
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="booking-service"
                    aria-invalid={errors.service ? "true" : undefined}
                    aria-describedby={
                      errors.service ? "booking-service-error" : undefined
                    }
                    className="field-input appearance-none pr-10"
                    {...register("service")}
                  >
                    {bookingServices.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body"
                    strokeWidth={1.8}
                  />
                </div>
                <FieldError
                  id="booking-service-error"
                  message={errors.service?.message}
                />
              </div>

              <fieldset
                aria-describedby={
                  errors.contactTime ? "booking-time-error" : undefined
                }
              >
                <legend className="field-label">
                  {bookingCopy.fields.contactTime.label}
                  <span aria-hidden="true">*</span>
                </legend>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {contactTimes.map((slot) => {
                    const inputId = `booking-time-${slot.value.toLowerCase()}`;
                    const active = selectedTime === slot.value;
                    return (
                      <label key={slot.value} htmlFor={inputId} className="block">
                        <input
                          id={inputId}
                          type="radio"
                          value={slot.value}
                          className="peer sr-only"
                          {...register("contactTime")}
                        />
                        <span
                          className={cn(
                            "flex cursor-pointer flex-col items-center rounded-[14px] border px-2 py-2.5 text-center transition-[background-color,border-color,color,transform] duration-200 ease-subtle peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink",
                            active
                              ? "border-ink bg-ink text-inverse"
                              : "border-line-subtle bg-paper text-ink hover:border-ink/30 hover:bg-surface",
                          )}
                        >
                          <span className="text-[13px] font-medium leading-none">
                            {slot.label}
                          </span>
                          <span
                            className={cn(
                              "mt-1.5 text-[11px] leading-none",
                              active ? "text-inverse/70" : "text-body",
                            )}
                          >
                            {slot.hours}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                <FieldError
                  id="booking-time-error"
                  message={errors.contactTime?.message}
                />
              </fieldset>

              <div>
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="booking-notes" className="field-label">
                    {bookingCopy.fields.notes.label}
                    <span className="font-normal text-body">
                      ({bookingCopy.fields.notes.optional})
                    </span>
                  </label>
                  <span className="text-[11.5px] tabular-nums text-body">
                    {notesValue.length}/500
                  </span>
                </div>
                <textarea
                  id="booking-notes"
                  rows={3}
                  maxLength={500}
                  placeholder={bookingCopy.fields.notes.placeholder}
                  aria-invalid={errors.notes ? "true" : undefined}
                  aria-describedby={
                    errors.notes
                      ? "booking-notes-error"
                      : "booking-notes-hint"
                  }
                  className="field-input mt-1.5 resize-none"
                  {...register("notes")}
                />
                {errors.notes ? (
                  <FieldError
                    id="booking-notes-error"
                    message={errors.notes.message}
                  />
                ) : (
                  <p
                    id="booking-notes-hint"
                    className="mt-1.5 text-[11.5px] leading-snug text-body"
                  >
                    {bookingCopy.fields.notes.hint}
                  </p>
                )}
              </div>

              <p className="flex items-start gap-2 text-[11.5px] leading-[1.5] text-body">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-px h-4 w-4 shrink-0 text-ink"
                  strokeWidth={1.7}
                />
                <span>
                  {bookingCopy.consentPrefix}{" "}
                  <Link
                    href="/kebijakan-privasi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink underline decoration-line-subtle underline-offset-2 transition-colors hover:decoration-ink"
                  >
                    {bookingCopy.consentLink}
                  </Link>
                </span>
              </p>

              {serverError ? (
                <div
                  role="alert"
                  className="rounded-[14px] border border-ink/15 bg-surface p-3.5"
                >
                  <p className="flex items-start gap-2 text-[12.5px] font-medium leading-snug text-ink">
                    <AlertCircle
                      aria-hidden="true"
                      className="mt-px h-4 w-4 shrink-0"
                      strokeWidth={1.9}
                    />
                    <span>{serverError}</span>
                  </p>
                  {fallbackUrl ? (
                    <a
                      href={fallbackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("phone_or_whatsapp_click", {
                          channel: "whatsapp",
                          section_source: source,
                          stage: "booking_fallback",
                        })
                      }
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink underline underline-offset-4"
                    >
                      <MessageCircle
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                        strokeWidth={1.8}
                      />
                      {bookingCopy.fallback.buttonLabel}
                    </a>
                  ) : null}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="type-button inline-flex h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-lime px-6 text-ink transition-[background-color,box-shadow,transform,opacity] duration-200 ease-subtle enabled:hover:-translate-y-px enabled:hover:bg-lime-hover enabled:hover:shadow-lime enabled:active:translate-y-0 enabled:active:bg-lime-active focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-lime-disabled disabled:text-muted disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin"
                      strokeWidth={2}
                    />
                    {bookingCopy.submittingLabel}
                  </>
                ) : (
                  <>
                    {bookingCopy.submitLabel}
                    <Plus
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={1.9}
                    />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </Modal>
  );
}
