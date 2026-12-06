"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { reel } from "@/data/site";

const OPEN_EVENT = "open-reel";

export function ReelButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {children}
    </button>
  );
}

function embedUrl() {
  if (reel.youtubeId) return `https://www.youtube-nocookie.com/embed/${reel.youtubeId}?autoplay=1&rel=0`;
  if (reel.vimeoId) return `https://player.vimeo.com/video/${reel.vimeoId}?autoplay=1&dnt=1`;
  return null;
}

export function ReelModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener(OPEN_EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const src = embedUrl();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Demo reel"
        >
          <motion.div
            className="relative aspect-video w-full max-w-6xl overflow-hidden bg-black ring-1 ring-accent/30"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {src ? (
              <iframe
                src={src}
                title="Arjun JS — Lighting Reel"
                className="absolute inset-0 h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted">
                <span className="text-fg">Demo reel goes here</span>
                <span>Set reel.youtubeId or reel.vimeoId in src/data/site.ts</span>
              </div>
            )}
          </motion.div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-5 top-5 font-mono text-xs uppercase tracking-[0.2em] text-muted hover:text-accent"
          >
            Close ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
