import Image from "next/image";
import { ShieldCheck, Sparkles } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { HeroCta } from "@/components/sections/HeroCta";
import { siteConfig } from "@/data/site";

const badgeIcons = {
  shield: ShieldCheck,
  sparkles: Sparkles,
} as const;

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="hero-section section-shell overflow-hidden"
    >
      <div className="hero-inner">
        <div className="hero-copy">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-[11px] font-medium leading-none tracking-[0.01em] text-white backdrop-blur-md sm:text-xs">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-lime"
              />
              {hero.badge}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="w-full">
            <h1 id="hero-title" className="type-h1 mt-4 text-white sm:mt-5">
              <span className="block text-hero-muted">{hero.titleMuted}</span>
              <span className="block text-white">{hero.titleStrong}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12} className="w-full">
            <p className="hero-lead type-body-lg mt-4 text-white/80 sm:mt-5">
              {hero.description}
            </p>
          </Reveal>

          <Reveal delay={0.18} className="hidden lg:mt-7 lg:block">
            <HeroCta className="h-12 px-6" />
          </Reveal>

          <Reveal delay={0.24} className="mt-8 w-full lg:mt-auto lg:pt-10">
            <div className="flex flex-col gap-2.5 lg:flex-row lg:items-stretch lg:gap-0">
              {hero.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={
                    index === 0
                      ? "flex flex-col lg:pr-7"
                      : "flex flex-col border-t border-white/20 pt-2.5 lg:border-t-0 lg:border-l lg:border-white/35 lg:pl-7 lg:pt-0"
                  }
                >
                  <span className="type-stat order-1 text-lime">
                    {stat.value}
                  </span>
                  <span className="order-2 mt-1 text-[11px] leading-tight text-white/75 lg:text-xs">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Doctor cutout anchored to the bottom edge of the hero */}
        <div className="hero-doctor-wrap">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            priority
            fetchPriority="high"
            sizes="(max-width: 1023px) 58vw, 40vw"
            className="hero-doctor-img"
          />
        </div>

        {/* Floating glass badges — desktop only */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
          {hero.badges.map((badge, index) => {
            const Icon = badgeIcons[badge.icon];
            const isFirst = index === 0;

            return (
              <div
                key={badge.title}
                className={
                  isFirst
                    ? "absolute right-5 top-[104px] animate-float xl:right-8"
                    : "absolute bottom-[130px] left-[49%] animate-float-slow xl:left-[48%]"
                }
                style={{ animationDelay: isFirst ? "0s" : "1.5s" }}
              >
                <div className="flex max-w-[252px] items-center gap-2.5 rounded-full border border-glass-light-border bg-glass-light py-2 pl-2 pr-4 shadow-float backdrop-blur-[12px]">
                  <span className="hero-badge-icon">
                    <Icon
                      aria-hidden="true"
                      className="h-[18px] w-[18px]"
                      strokeWidth={1.7}
                    />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[12px] font-medium leading-tight text-ink">
                      {badge.title}
                    </span>
                    <span className="mt-0.5 text-[11px] leading-tight text-body">
                      {badge.subtitle}
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile CTA floating above the bottom edge of the photo */}
        <div className="hero-mobile-cta lg:hidden">
          <HeroCta fullWidth className="h-[52px]" />
        </div>
      </div>
    </section>
  );
}
