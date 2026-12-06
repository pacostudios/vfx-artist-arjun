"use client";

import Image from "next/image";
import { useState } from "react";
import type { Pass } from "@/data/site";

/**
 * Stacks render passes with additive (screen) blending so toggling them
 * rebuilds the frame light by light.
 */
export function PassViewer({ passes }: { passes: Pass[] }) {
  const [on, setOn] = useState<boolean[]>(() => passes.map(() => true));
  const hasImages = passes.some((p) => p.image);

  return (
    <div>
      <div className="relative aspect-video overflow-hidden bg-black">
        {passes.map((p, i) => (
          <div
            key={p.name}
            className="absolute inset-0 transition-opacity duration-500"
            style={{ opacity: on[i] ? 1 : 0, mixBlendMode: "screen" }}
          >
            {p.image ? (
              <Image src={p.image} alt={`${p.name} pass`} fill sizes="100vw" className="object-cover" />
            ) : (
              <div
                className="absolute inset-0"
                style={{ background: `radial-gradient(55% 65% at ${p.from}, rgba(${p.tint},0.55), transparent 70%)` }}
              />
            )}
          </div>
        ))}
        {!hasImages && (
          <p className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-fg/50">
            Placeholder passes · add images in src/data/site.ts
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {passes.map((p, i) => (
          <button
            key={p.name}
            type="button"
            aria-pressed={on[i]}
            onClick={() => setOn((s) => s.map((v, j) => (j === i ? !v : v)))}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition ${
              on[i] ? "border-accent text-fg" : "border-line text-muted"
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: on[i] ? `rgb(${p.tint})` : "transparent", boxShadow: on[i] ? `0 0 10px rgb(${p.tint})` : "none", border: `1px solid rgb(${p.tint})` }}
            />
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
