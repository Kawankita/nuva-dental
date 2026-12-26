import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";

import { BookingProvider } from "@/components/providers/BookingProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { jsonLd, siteConfig } from "@/data/site";

import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-onest",
  display: "swap",
});

const { ui } = siteConfig;

// Optional GA4 property. When empty, analytics events still accumulate in
// window.dataLayer so a GTM container can consume them instead.
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Nuva Dental — Klinik Bedah Mulut & Implan Digital",
    template: "%s | Nuva Dental",
  },
  description: siteConfig.shortDescription,
  applicationName: siteConfig.name,
  keywords: [
    "klinik bedah mulut",
    "implan gigi digital",
    "restorasi total",
    "implan rahang penuh",
    "pencabutan gigi presisi",
    "perawatan resesi gusi",
    "regenerasi tulang rahang",
    "Nuva Dental",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Nuva Dental — Klinik Bedah Mulut & Implan Digital",
    description: siteConfig.shortDescription,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Nuva Dental — Klinik Bedah Mulut & Implan Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nuva Dental — Klinik Bedah Mulut & Implan Digital",
    description: siteConfig.shortDescription,
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={onest.variable}
      data-scroll-behavior="smooth"
    >
      <body>
        <a
          href="#konten"
          className="sr-only z-[200] rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-2 focus:outline-offset-2 focus:outline-white"
        >
          {ui.skipToContent}
        </a>
        <BookingProvider>{children}</BookingProvider>
        <SmoothScroll />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {gaMeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(gaMeasurementId)});`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
