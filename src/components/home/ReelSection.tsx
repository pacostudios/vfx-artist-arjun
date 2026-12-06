import { profile, reel, tools } from "@/data/site";
import { embedUrl } from "@/lib/reel";
import { Frame } from "../Frame";
import { ReelPlayer } from "../ReelPlayer";
import { Reveal } from "../Reveal";
import { SectionLabel } from "../SectionLabel";

/** The demo reel, playable right on the page. */
export function ReelSection() {
  const src = embedUrl("player", false);

  return (
    <section id="reel" className="-scroll-mt-24 relative mx-auto max-w-[1600px] px-5 pt-32 md:px-10">
      <SectionLabel>Demo reel</SectionLabel>

      <Reveal>
        <div className="relative">
          {/* light spill behind the screen */}
          <div
            className="pointer-events-none absolute -inset-10 -z-10 blur-3xl"
            style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(0,180,216,0.22), transparent 70%)" }}
            aria-hidden
          />
          {src ? (
            <div className="relative aspect-video overflow-hidden bg-black ring-1 ring-accent/30">
              <ReelPlayer title={`${profile.name} — Demo Reel`} />
            </div>
          ) : (
            <Frame
              media={{ src: reel.poster, alt: "Demo reel" }}
              hint="set reel.youtubeId or reel.vimeoId"
              className="ring-1 ring-accent/30"
            />
          )}
        </div>
      </Reveal>

      <div className="mt-6 flex flex-col justify-between gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted md:flex-row">
        <span>
          {profile.name} · {profile.role} Reel
        </span>
        <span>{tools.slice(0, 4).join(" · ")}</span>
      </div>
    </section>
  );
}
