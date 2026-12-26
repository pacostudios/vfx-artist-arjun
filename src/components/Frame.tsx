import Image from "next/image";
import type { Media } from "@/data/site";

type Props = {
  media: Media;
  /** CSS aspect-ratio, e.g. "16/9" or "4/5". */
  ratio?: string;
  /** Hint shown on the placeholder, e.g. where to put the file. */
  hint?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Shows an image, or a lit placeholder "template" with crop marks when no
 * image has been added yet.
 */
export function Frame({ media, ratio = "16/9", hint, className = "", priority, sizes = "100vw" }: Props) {
  return (
    <div
      className={`relative overflow-hidden bg-[#0d1114] ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {media.src ? (
        <Image src={media.src} alt={media.alt} fill priority={priority} sizes={sizes} className="object-cover" style={{ objectPosition: media.position }} />
      ) : (
        <Placeholder label={media.alt} ratio={ratio} hint={hint} />
      )}
    </div>
  );
}

function Placeholder({ label, ratio, hint }: { label: string; ratio: string; hint?: string }) {
  return (
    <div role="img" aria-label={`${label} (placeholder)`} className="absolute inset-0">
      {/* key light falloff */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 70% at 30% 20%, rgba(0,180,216,0.28), transparent 60%), radial-gradient(60% 60% at 85% 90%, rgba(0,180,216,0.08), transparent 70%)",
        }}
      />
      {/* rule-of-thirds guides */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, transparent calc(33.33% - 0.5px), #fff calc(33.33% - 0.5px), #fff calc(33.33% + 0.5px), transparent calc(33.33% + 0.5px), transparent calc(66.66% - 0.5px), #fff calc(66.66% - 0.5px), #fff calc(66.66% + 0.5px), transparent calc(66.66% + 0.5px)), linear-gradient(to bottom, transparent calc(33.33% - 0.5px), #fff calc(33.33% - 0.5px), #fff calc(33.33% + 0.5px), transparent calc(33.33% + 0.5px), transparent calc(66.66% - 0.5px), #fff calc(66.66% - 0.5px), #fff calc(66.66% + 0.5px), transparent calc(66.66% + 0.5px))",
        }}
      />
      {/* crop marks */}
      {["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "left-3 bottom-3 border-l border-b", "right-3 bottom-3 border-r border-b"].map((c) => (
        <span key={c} className={`absolute h-4 w-4 border-accent/70 ${c}`} />
      ))}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-6 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-fg/50">
        <span className="text-fg/80">{label}</span>
        <span>
          {ratio.replace("/", ":")} · add image{hint ? ` · ${hint}` : ""}
        </span>
      </div>
    </div>
  );
}
