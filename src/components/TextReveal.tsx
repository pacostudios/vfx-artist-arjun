"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

type By = "lines" | "words" | "chars";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** What rises in: whole lines, words, or single letters. */
  by?: By;
  delay?: number;
  /** ScrollTrigger start, e.g. "top 85%" = when the top of the text reaches 85% down the viewport. */
  start?: string;
};

const STAGGER: Record<By, number> = { lines: 0.12, words: 0.06, chars: 0.025 };

/**
 * Text that rises out of a mask as it scrolls into view (GSAP SplitText + ScrollTrigger).
 * Hidden by CSS (.text-reveal) until split, so there is no flash of the final text.
 * When the reveal finishes the element gets `.is-revealed` (hook for follow-up CSS
 * animations) and the masks are opened so glows / shadows are not clipped.
 */
export function TextReveal({ children, as: Tag = "div", className = "", by = "lines", delay = 0, start = "top 85%" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let played = false;
        const split = SplitText.create(el, {
          type: by === "chars" ? "words,chars" : by === "words" ? "words" : "lines",
          mask: by,
          // re-split when fonts load or the width changes, so lines stay correct
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            // re-split after it already played (font load / resize): stay revealed
            if (played) {
              gsap.set(self.masks, { overflow: "visible" });
              return;
            }
            return gsap.from(self[by], {
              yPercent: 110,
              duration: by === "chars" ? 0.9 : 1.1,
              ease: "expo.out",
              stagger: STAGGER[by],
              delay,
              scrollTrigger: { trigger: el, start, once: true },
              onComplete() {
                played = true;
                gsap.set(self.masks, { overflow: "visible" });
                el.classList.add("is-revealed");
              },
            });
          },
        });
        return () => split.revert();
      });
      // reduced motion: just show the text
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { visibility: "visible" });
        el.classList.add("is-revealed");
      });
    },
    { scope: ref, dependencies: [by, delay, start] },
  );

  return (
    <Tag ref={ref} className={`text-reveal ${className}`}>
      {children}
    </Tag>
  );
}
