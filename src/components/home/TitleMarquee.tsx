import { HeartbeatDot } from "../HeartbeatDot";

/** Scrolling strip of titles, looping endlessly. */
export function TitleMarquee({ titles, className = "" }: { titles: string[]; className?: string }) {
  return (
    <div className={`relative overflow-hidden border-y border-line py-6 ${className}`} aria-hidden>
      <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-12 whitespace-nowrap motion-reduce:animate-none">
        {[...titles, ...titles].map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-4xl tracking-tight text-fg/80 md:text-6xl">
            {t}
            <HeartbeatDot className="h-3 w-3 md:h-4 md:w-4" />
          </span>
        ))}
      </div>
    </div>
  );
}
