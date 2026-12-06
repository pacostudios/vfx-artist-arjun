"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/site";
import { Frame } from "../Frame";
import { SectionLabel } from "../SectionLabel";

export function WorkList() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });
  const listRef = useRef<HTMLUListElement>(null);

  // Scrolling moves the list out from under a still cursor without firing
  // pointerleave, which left the fixed preview floating over other sections.
  // On every scroll, check what is actually under the cursor.
  useEffect(() => {
    if (active === null) return;
    const onScroll = () => {
      const el = document.elementFromPoint(x.get(), y.get());
      if (!el || !listRef.current?.contains(el)) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [active, x, y]);

  return (
    <section id="work" className="relative mx-auto max-w-[1600px] px-5 py-32 md:px-10">
      <SectionLabel>Production WORKS</SectionLabel>

      <ul
        ref={listRef}
        className="border-t border-line"
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onPointerLeave={() => setActive(null)}
      >
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/work/${p.slug}`}
              onPointerEnter={() => setActive(i)}
              onClick={() => setActive(null)}
              className="group grid grid-cols-12 items-baseline gap-4 py-7 transition-colors md:py-10"
            >
              <span className="col-span-2 font-mono text-xs text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <span className="col-span-10 font-display text-3xl font-normal tracking-tight transition-all duration-500 group-hover:translate-x-3 group-hover:text-accent md:col-span-6 md:text-6xl">
                {p.title}
              </span>
              <span className="col-span-8 col-start-3 font-mono text-xs uppercase tracking-[0.15em] text-muted md:col-span-3 md:col-start-auto">
                {p.role}
              </span>
              <span className="col-span-2 text-right font-mono text-xs text-muted">{p.year}</span>
            </Link>
            {/* mobile: show the frame inline */}
            <div className="pb-6 md:hidden">
              <Frame media={p.cover} sizes="100vw" />
            </div>
          </li>
        ))}
      </ul>

      {/* desktop: cursor-following preview */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[380px] md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      >
        <AnimatePresence mode="wait">
          {active !== null && (
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="shadow-[0_0_80px_rgba(0,180,216,0.25)]"
            >
              {projects[active].previewVideo ? (
                <video src={projects[active].previewVideo} autoPlay muted loop playsInline className="aspect-video w-full object-cover" />
              ) : (
                <Frame media={projects[active].cover} sizes="380px" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
