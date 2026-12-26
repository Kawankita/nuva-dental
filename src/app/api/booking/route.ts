import { NextResponse } from "next/server";
import { z } from "zod";

import { bookingCopy } from "@/data/booking";
import { siteConfig } from "@/data/site";
import {
  bookingSchema,
  buildBookingWhatsappMessage,
  buildWhatsappUrl,
  normalizeWhatsapp,
} from "@/lib/booking-schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const MAX_BODY_BYTES = 8 * 1024;

/** Best-effort in-memory rate limit (per warm serverless instance). */
const rateLimitStore = new Map<string, number[]>();

const noStoreHeaders = { "Cache-Control": "no-store" };

function jsonError(message: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json(
    { ok: false, message, ...extra },
    { status, headers: noStoreHeaders },
  );
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function checkRateLimit(
  key: string,
  now: number,
): { allowed: boolean; retryAfterSeconds: number } {
  const recent = (rateLimitStore.get(key) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    return {
      allowed: false,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000),
      ),
    };
  }

  recent.push(now);
  rateLimitStore.set(key, recent);

  // Opportunistic cleanup so the map cannot grow without bound.
  if (rateLimitStore.size > 2000) {
    for (const [entryKey, timestamps] of rateLimitStore) {
      if (!timestamps.some((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)) {
        rateLimitStore.delete(entryKey);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

async function notifyWebhook(payload: Record<string, unknown>): Promise<void> {
  const url = process.env.BOOKING_WEBHOOK_URL?.trim();
  if (!url) return;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      console.error(`[booking] Webhook merespons dengan status ${response.status}.`);
    }
  } catch (error) {
    // A failed notification must not block the patient's WhatsApp hand-off.
    console.error("[booking] Gagal mengirim notifikasi webhook:", error);
  }
}

export async function POST(request: Request) {
  const now = Date.now();

  const rate = checkRateLimit(getClientKey(request), now);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, message: bookingCopy.validation.rateLimited },
      {
        status: 429,
        headers: {
          ...noStoreHeaders,
          "Retry-After": String(rate.retryAfterSeconds),
        },
      },
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonError(bookingCopy.validation.generic, 413);
  }

  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return jsonError(bookingCopy.validation.generic, 413);
    }
    payload = JSON.parse(raw);
  } catch {
    return jsonError(bookingCopy.validation.generic, 400);
  }

  // Honeypot: real users never see or fill the "website" field.
  const honeypot =
    payload && typeof payload === "object" && "website" in payload
      ? String((payload as { website?: unknown }).website ?? "")
      : "";
  if (honeypot.trim().length > 0) {
    return jsonError(bookingCopy.validation.generic, 400);
  }

  const parsed = bookingSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors = z.flattenError(parsed.error).fieldErrors;
    return jsonError(bookingCopy.validation.generic, 422, { fieldErrors });
  }

  const data = parsed.data;
  const message = buildBookingWhatsappMessage(data);
  const whatsappUrl = buildWhatsappUrl(
    siteConfig.contact.whatsappNumber,
    message,
  );

  await notifyWebhook({
    type: "booking_request",
    submittedAt: new Date(now).toISOString(),
    fullName: data.fullName,
    whatsapp: normalizeWhatsapp(data.whatsapp),
    service: data.service,
    contactTime: data.contactTime,
    notes: data.notes?.trim() || null,
    source: "landing_page",
    userAgent: request.headers.get("user-agent") ?? null,
  });

  return NextResponse.json(
    {
      ok: true,
      whatsappUrl,
      message: bookingCopy.success.body,
    },
    { status: 200, headers: noStoreHeaders },
  );
}
