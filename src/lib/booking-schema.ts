import { z } from "zod";

import {
  bookingCopy,
  bookingServices,
  contactTimeValues,
} from "@/data/booking";
import { siteConfig } from "@/data/site";

const whatsappPattern = /^(?:\+62|62|0)8[1-9][0-9\s-]{6,12}$/;
const fullNamePattern = /^[\p{L}\p{M}.,'\s-]+$/u;

export const bookingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, bookingCopy.validation.fullNameMin)
    .max(80, bookingCopy.validation.fullNameMax)
    .regex(fullNamePattern, bookingCopy.validation.fullNameChars),
  whatsapp: z
    .string()
    .trim()
    .min(1, bookingCopy.validation.whatsappRequired)
    .regex(whatsappPattern, bookingCopy.validation.whatsappFormat),
  service: z
    .string()
    .trim()
    .min(1, bookingCopy.validation.serviceInvalid)
    .refine((value) => bookingServices.includes(value), {
      error: bookingCopy.validation.serviceInvalid,
    }),
  contactTime: z.enum(contactTimeValues, {
    error: bookingCopy.validation.contactTimeInvalid,
  }),
  notes: z
    .string()
    .trim()
    .max(500, bookingCopy.validation.notesMax)
    .optional(),
  // Honeypot: hidden from people, tempting to bots. Must stay empty.
  website: z.string().max(0, "Permintaan tidak valid.").optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
export type BookingPayload = z.input<typeof bookingSchema>;

/** Converts 08xx / +628xx / 628xx into the 628xx form required by wa.me. */
export function normalizeWhatsapp(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  if (digits.startsWith("8")) return `62${digits}`;
  return digits;
}

export function formatWhatsapp(input: string): string {
  const normalized = normalizeWhatsapp(input);
  if (!normalized.startsWith("628")) return normalized;
  const local = `0${normalized.slice(2)}`;
  return local.replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");
}

type WhatsappBookingData = Pick<
  BookingFormValues,
  "fullName" | "whatsapp" | "service" | "contactTime" | "notes"
>;

export function buildBookingWhatsappMessage(data: WhatsappBookingData): string {
  const note = data.notes?.trim();
  const lines = [
    `Halo ${siteConfig.name}, saya ${data.fullName} ingin menjadwalkan konsultasi.`,
    "",
    `Layanan: ${data.service}`,
    `Waktu dihubungi: ${data.contactTime}`,
    `Nomor WhatsApp: ${formatWhatsapp(data.whatsapp)}`,
    note ? `Catatan: ${note}` : null,
    "",
    "Mohon informasi jadwal yang tersedia. Terima kasih.",
  ];

  return lines.filter((line): line is string => line !== null).join("\n");
}

export function buildWhatsappUrl(number: string, message: string): string {
  // Keep placeholder X characters visible (e.g. 628XXXXXXXXXX) instead of
  // silently producing a broken "wa.me/628" link before the clinic configures it.
  const target = number.replace(/[^\dX]/gi, "");
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export function buildFallbackWhatsappUrl(data: WhatsappBookingData): string {
  return buildWhatsappUrl(
    siteConfig.contact.whatsappNumber,
    buildBookingWhatsappMessage(data),
  );
}
