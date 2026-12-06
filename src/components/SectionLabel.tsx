"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** "01 —— LABEL": the rule draws itself, then the number and label slide in, on scroll into view. */
export function SectionLabel({ index, children }: { index: string; children: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: "top 90%", once: true } })
          .from("[data-index]", { yPercent: 100, opacity: 0, duration: 0.6, ease: "power3.out" })
          .from("[data-rule]", { scaleX: 0, duration: 0.7, ease: "power3.inOut" }, "-=0.3")
          .from("[data-text]", { x: -12, opacity: 0, duration: 0.7, ease: "power3.out" }, "-=0.35");
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="mb-10 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] text-muted">
      <span className="overflow-hidden">
        <span data-index className="block text-accent">
          {index}
        </span>
      </span>
      <span data-rule className="h-px w-10 origin-left bg-line" />
      <span data-text>{children}</span>
    </div>
  );
}
