"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { profile, reel, tools } from "@/data/site";
import { ReelButton } from "../Reel";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.85]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  const letters = profile.name.toUpperCase().split("");

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden">
      {/* Background: reel loop if provided, otherwise a drifting light rig */}
      <div className="absolute inset-0">
        {reel.loop ? (
          <video
            className="h-full w-full object-cover"
            src={reel.loop}
            poster={reel.poster}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <div className="absolute inset-0">
            <div
              className="drift absolute -inset-[20%]"
              style={{ background: "radial-gradient(40% 45% at 30% 35%, rgba(0,180,216,0.35), transparent 70%)" }}
            />
            <div
              className="drift-slow absolute -inset-[20%]"
              style={{ background: "radial-gradient(30% 35% at 75% 70%, rgba(255,200,150,0.12), transparent 70%)" }}
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/30 via-transparent to-bg" />
        <motion.div className="absolute inset-0 bg-bg" style={{ opacity: dim }} />
      </div>

      {/* Letterbox bars */}
      <div className="absolute inset-x-0 top-0 h-[6vh] bg-black" />
      <div className="absolute inset-x-0 bottom-0 h-[6vh] bg-black" />

      <motion.div
        style={{ y: lift }}
        className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-[12vh] md:px-10"
      >
        <motion.p
          className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-accent"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          {profile.role} · 3D &amp; VFX
        </motion.p>

        <h1 className="flex flex-wrap text-[18vw] font-semibold leading-[0.82] tracking-[-0.04em] md:text-[15vw]" aria-label={profile.name}>
          {letters.map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden
              className={ch === " " ? "w-[0.25em]" : ""}
              initial={reduce ? false : { opacity: 0, filter: "blur(12px) brightness(0)" }}
              animate={{ opacity: 1, filter: "blur(0px) brightness(1)" }}
              transition={{ delay: 0.3 + i * 0.07, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {ch}
            </motion.span>
          ))}
        </h1>

        <motion.div
          className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1 }}
        >
          <p className="max-w-md text-base text-fg/70 md:text-lg">{profile.intro}</p>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <ReelButton className="group flex items-center gap-4 text-left">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-bg transition group-hover:scale-110">
                <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden>
                  <path d="M0 0l14 8-14 8z" />
                </svg>
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.2em]">Play demo reel</span>
            </ReelButton>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{tools.slice(0, 4).join(" · ")}</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
