"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ScrollTrigger } from "@/lib/gsap";

export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const backForward = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      // Sections start exactly at the top of the screen: each has 128px of top padding,
      // which clears the nav (68px), so no extra offset; one would show the previous section.
      anchors: true,
      lerp: 0.07,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      // Kill any in-flight smooth scroll when a link to another page is clicked,
      // otherwise it carries on and drags the new page down.
      stopInertiaOnNavigate: true,
    });
    lenisRef.current = lenis;
    // keep GSAP ScrollTrigger in step with Lenis's smoothed scroll position
    lenis.on("scroll", ScrollTrigger.update);
    const onPop = () => (backForward.current = true);
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page: start at the top. Back/forward: leave Next's scroll restoration alone.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (backForward.current) {
      backForward.current = false;
      return;
    }
    if (!window.location.hash) lenis.scrollTo(0, { immediate: true, force: true });
    // new page = new layout: recalculate trigger positions
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return null;
}
