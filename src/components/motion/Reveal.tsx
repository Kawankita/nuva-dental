"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  start?: string;
  duration?: number;
};

/**
 * GSAP scroll reveal wrapped in gsap.context + gsap.matchMedia.
 * Content is server-rendered visible; animation only runs for users who have
 * not requested reduced motion, and everything is reverted on unmount.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  start = "top 90%",
  duration = 0.8,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(element, {
          opacity: 0,
          y,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start,
            once: true,
          },
        });
      });
    }, element);

    return () => ctx.revert();
  }, [delay, duration, start, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
