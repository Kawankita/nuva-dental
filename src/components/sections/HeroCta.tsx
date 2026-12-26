"use client";

import { Plus } from "lucide-react";

import { useBooking } from "@/components/providers/BookingProvider";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

type HeroCtaProps = {
  fullWidth?: boolean;
  className?: string;
};

/** Primary hero CTA — opens the booking modal with the general consultation service. */
export function HeroCta({ fullWidth = false, className }: HeroCtaProps) {
  const { openBooking } = useBooking();

  return (
    <Button
      variant="primary-lime"
      size="lg"
      fullWidth={fullWidth}
      icon={<Plus aria-hidden="true" className="h-4 w-4" strokeWidth={2} />}
      onClick={() =>
        openBooking({ service: siteConfig.hero.ctaService, source: "hero" })
      }
      className={className}
    >
      {siteConfig.hero.ctaLabel}
    </Button>
  );
}
