"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const backForward = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -72 },
      lerp: 0.07,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      // Kill any in-flight smooth scroll when a link to another page is clicked,
      // otherwise it carries on and drags the new page down.
      stopInertiaOnNavigate: true,
    });
    lenisRef.current = lenis;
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
  }, [pathname]);

  return null;
}
