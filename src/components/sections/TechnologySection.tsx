"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "lucide-react";

import { MethodDetailModal } from "@/components/modals/MethodDetailModal";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import {
  implantMethods,
  technologyMeta,
  type ImplantMethod,
} from "@/data/technology";
import { trackEvent } from "@/lib/analytics";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function TechnologySection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeMethod, setActiveMethod] = useState<ImplantMethod | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  // Depth and entrance motion for the centrepiece — disabled for reduced motion.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const callouts = gsap.utils.toArray<HTMLElement>(
          "[data-tech-callout]",
          stage,
        );

        gsap.from(callouts, {
          opacity: 0,
          y: 18,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stage,
            start: "top 80%",
            once: true,
          },
        });

        gsap.to("[data-tech-art]", {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        gsap.fromTo(
          "[data-tech-rings]",
          { scale: 0.9, opacity: 0.45 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 92%",
              end: "center 55%",
              scrub: 0.8,
            },
          },
        );
      });
    }, stage);

    return () => ctx.revert();
  }, []);

  const openMethod = (method: ImplantMethod) => {
    trackEvent("tech_callout_open", {
      method_id: method.id,
      method_title: method.title,
    });
    setActiveMethod(method);
    setDetailOpen(true);
  };

  return (
    <section
      id="teknologi"
      aria-labelledby="technology-title"
      className="tech-section section-shell bg-paper"
    >
      <Reveal className="relative z-[2]">
        <Badge>{technologyMeta.eyebrow}</Badge>
        <h2
          id="technology-title"
          className="type-h2 mt-3.5 text-ink sm:mt-4"
        >
          <span className="block">{technologyMeta.titlePrimary}</span>
          <span className="block text-muted">{technologyMeta.titleAccent}</span>
        </h2>
      </Reveal>

      <div ref={stageRef} className="tech-stage">
        <div className="tech-aura" aria-hidden="true">
          <div className="tech-aura-inner" data-tech-rings>
            <span className="tech-ring" />
            <span className="tech-ring" />
            <span className="tech-ring" />
            <span className="tech-ring" />
          </div>
        </div>

        <div className="tech-grid">
          {implantMethods.map((method, index) => (
            <button
              key={method.id}
              type="button"
              className="tech-callout"
              data-index={index}
              data-tech-callout
              aria-label={technologyMeta.calloutOpenTemplate.replace(
                "{title}",
                method.title,
              )}
              onClick={() => openMethod(method)}
            >
              <span className="tech-callout-head">
                <span className="tech-bullseye" aria-hidden="true" />
                <span className="tech-callout-title">{method.title}</span>
              </span>
              <span className="tech-callout-desc">
                {method.shortDescription}
              </span>
              <span className="tech-callout-more">
                {technologyMeta.moreLabel}
                <span className="tech-callout-more-icon" aria-hidden="true">
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.9} />
                </span>
              </span>
            </button>
          ))}

          <div className="tech-center">
            <div className="tech-center-art" data-tech-art>
              <span className="tech-center-glow" aria-hidden="true" />
              <div className="tech-center-float">
                <Image
                  src={technologyMeta.centerImage.src}
                  alt={technologyMeta.centerImage.alt}
                  width={technologyMeta.centerImage.width}
                  height={technologyMeta.centerImage.height}
                  sizes="(max-width: 767px) 62vw, (max-width: 1023px) 330px, 430px"
                  loading="eager"
                  className="tech-center-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <MethodDetailModal
        method={activeMethod}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
      />
    </section>
  );
}
