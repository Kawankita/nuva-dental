import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle, Phone } from "lucide-react";

import { ToothIcon } from "@/components/ui/ToothIcon";
import { privacyMeta, privacySections } from "@/data/legal";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: privacyMeta.title,
  description: privacyMeta.description,
  alternates: { canonical: "/kebijakan-privasi" },
};

const { contact, name } = siteConfig;
const whatsappHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
  `Halo ${siteConfig.name}, saya ingin bertanya mengenai data konsultasi saya.`,
)}`;

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh bg-paper">
      <header className="sticky top-0 z-30 border-b border-line-subtle bg-paper/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] w-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            aria-label={siteConfig.ui.homeLabel}
            className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime text-ink">
              <ToothIcon className="h-[18px] w-[18px]" />
            </span>
            <span className="text-[17px] font-medium tracking-[-0.025em] text-ink">
              {name}
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-surface px-4 text-[13px] font-medium text-ink transition-[background-color,transform] duration-200 ease-subtle hover:bg-chip active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4"
              strokeWidth={1.8}
            />
            <span className="hidden sm:inline">{privacyMeta.backLabel}</span>
            <span className="sm:hidden">Beranda</span>
          </Link>
        </div>
      </header>

      <main id="konten" className="mx-auto w-full max-w-[1120px] px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div className="max-w-[760px]">
          <p className="inline-flex items-center gap-2 rounded-full bg-chip px-3.5 py-2 text-[11px] font-medium leading-none tracking-[0.01em] text-body">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime" />
            {privacyMeta.eyebrow}
          </p>
          <h1 className="type-h1 mt-4 text-ink sm:text-[46px]">
            {privacyMeta.title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.65] text-body">
            {privacyMeta.intro}
          </p>
          <p className="mt-3 text-[12px] text-body">
            {privacyMeta.updatedLabel}: {privacyMeta.updatedAt}
          </p>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
          <div className="space-y-4">
            {privacySections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="rounded-[20px] bg-surface p-5 sm:p-7"
              >
                <h2 className="text-[18px] font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[20px]">
                  {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="mt-3 text-[13.5px] leading-[1.7] text-body"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-3 space-y-2">
                    {section.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-body"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <aside className="rounded-[20px] bg-ink p-6 text-white lg:sticky lg:top-[92px]">
            <h2 className="text-[19px] font-medium leading-snug tracking-[-0.02em]">
              {privacyMeta.contactTitle}
            </h2>
            <p className="mt-2.5 text-[13px] leading-[1.65] text-white/70">
              {privacyMeta.contactBody}
            </p>
            <div className="mt-5 space-y-2.5">
              <a
                href={contact.phoneHref}
                className="flex items-center gap-3 rounded-[14px] border border-white/15 bg-white/[0.06] px-4 py-3 transition-colors duration-200 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-full bg-lime text-ink">
                  <Phone
                    aria-hidden="true"
                    className="h-4 w-4"
                    strokeWidth={1.8}
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] leading-tight text-white/60">
                    {privacyMeta.phoneLabel}
                  </span>
                  <span className="mt-0.5 block truncate text-[13.5px] font-medium leading-tight">
                    {contact.phoneDisplay}
                  </span>
                </span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-[14px] border border-white/15 bg-white/[0.06] px-4 py-3 transition-colors duration-200 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-full bg-lime text-ink">
                  <MessageCircle
                    aria-hidden="true"
                    className="h-4 w-4"
                    strokeWidth={1.8}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] leading-tight text-white/60">
                    {privacyMeta.whatsappLabel}
                  </span>
                  <span className="mt-0.5 block truncate text-[13.5px] font-medium leading-tight">
                    {contact.phoneDisplay}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 flex-none text-white/50"
                  strokeWidth={1.8}
                />
              </a>
            </div>
            <p className="mt-5 border-t border-white/10 pt-4 text-[11.5px] leading-[1.6] text-white/50">
              {privacyMeta.footerNote}
            </p>
          </aside>
        </div>
      </main>
    </div>
  );
}
