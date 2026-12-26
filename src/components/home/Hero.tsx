"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { profile, tools } from "@/data/site";

// Name reveal timing (seconds). Everything else in the hero waits for the name.
const NAME_START = 0.4;
const LETTER_GAP = 0.12;
const LETTER_FADE = 2.4; // opacity
const LETTER_FOCUS = 3.2; // blur clearing + slight rise
const REST_AFTER = 1.2; // how long after the last letter starts before the rest of the hero comes in

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.85]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  const letters = profile.name.toUpperCase().split("");
  // when the rest of the hero comes in: shortly after the last letter has started to focus
  const nameDone = NAME_START + (letters.length - 1) * LETTER_GAP + REST_AFTER;

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden">
      {/* Background: drifting light rig */}
      <div className="absolute inset-0">
        <div className="absolute inset-0">
          <div
            className="drift absolute -inset-[20%]"
            style={{ background: "radial-gradient(42% 48% at 30% 35%, rgba(0,180,216,0.5), transparent 70%)" }}
          />
          <div
            className="drift-slow absolute -inset-[20%]"
            style={{ background: "radial-gradient(36% 40% at 75% 70%, rgba(255,140,60,0.32), transparent 70%)" }}
          />
        </div>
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
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: nameDone, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {profile.role} · CGI &amp; VFX
        </motion.p>

        <h1 className="flex flex-wrap text-[18vw] font-semibold leading-[0.82] tracking-[-0.04em] md:text-[15vw]" aria-label={profile.name}>
          {letters.map((ch, i) => (
            // blur-in reveal: each letter focuses out of a soft blur. Opacity settles first
            // and the blur clears more slowly, with a long gentle ease and overlapping letters,
            // so it reads as one smooth wave rather than letters popping in.
            <motion.span
              key={i}
              aria-hidden
              className={ch === " " ? "w-[0.25em]" : "inline-block will-change-[filter,opacity,transform]"}
              initial={reduce ? false : { opacity: 0, filter: "blur(14px)", y: "0.06em" }}
              animate={{ opacity: 1, filter: "blur(0px)", y: "0em" }}
              transition={{
                opacity: { delay: NAME_START + i * LETTER_GAP, duration: LETTER_FADE, ease: [0.33, 1, 0.68, 1] },
                filter: { delay: NAME_START + i * LETTER_GAP, duration: LETTER_FOCUS, ease: [0.22, 1, 0.36, 1] },
                y: { delay: NAME_START + i * LETTER_GAP, duration: LETTER_FOCUS, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              {/* separate element: the reveal above animates its own filter */}
              <span className="glass-text">{ch}</span>
            </motion.span>
          ))}
        </h1>

        <motion.div
          className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: nameDone + 0.15, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="max-w-md text-base text-fg/70 md:text-lg">{profile.intro}</p>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{tools.slice(0, 5).join(" · ")}</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
