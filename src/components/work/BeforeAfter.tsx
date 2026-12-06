"use client";

import { useState } from "react";
import type { Media } from "@/data/site";
import { Frame } from "../Frame";

type Props = { before: Media; after: Media; beforeLabel: string; afterLabel: string };

/** Drag to wipe between the unlit/clay frame and the final lit frame. */
export function BeforeAfter({ before, after, beforeLabel, afterLabel }: Props) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative select-none">
      <Frame media={after} hint="after" />
      <div className="absolute inset-0 grayscale" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Frame media={before} hint="before" className="h-full brightness-50" />
      </div>

      {/* handle */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -translate-x-1/2 border-l border-accent shadow-[0_0_20px_rgba(0,180,216,0.8)]" />
        <div className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent font-mono text-xs text-bg">
          ⇆
        </div>
      </div>

      <span className="pointer-events-none absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-fg/80">{beforeLabel}</span>
      <span className="pointer-events-none absolute right-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{afterLabel}</span>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
