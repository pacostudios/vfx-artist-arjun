"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** "—— LABEL": the rule draws itself, then the label slides in, on scroll into view. */
export function SectionLabel({ children }: { children: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: "top 90%", once: true } })
          .from("[data-rule]", { scaleX: 0, duration: 0.7, ease: "power3.inOut" })
          .from("[data-text]", { x: -12, opacity: 0, duration: 0.7, ease: "power3.out" }, "-=0.35");
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="mb-10 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] text-muted">
      <span data-rule className="h-px w-10 origin-left bg-accent/60" />
      <span data-text>{children}</span>
    </div>
  );
}
