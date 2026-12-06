import { artstation, personalProjects, type PersonalProject } from "@/data/site";
import { Frame } from "../Frame";
import { Parallax } from "../Parallax";
import { Reveal } from "../Reveal";
import { SectionLabel } from "../SectionLabel";

function Card({ p }: { p: PersonalProject }) {
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden">
      <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
        <Parallax>
          <Frame media={p.image} ratio="4/3" sizes="(min-width: 768px) 50vw, 100vw" />
        </Parallax>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
        <span className="text-xl font-medium tracking-tight text-white md:text-3xl">{p.title}</span>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 transition group-hover:text-accent">
          View ↗
        </span>
      </div>
    </a>
  );
}

export function PersonalProjects() {
  return (
    <section id="personal" className="mx-auto max-w-[1600px] px-5 py-32 md:px-10">
      <SectionLabel index="03">Personal projects</SectionLabel>

      <div className="grid gap-4 md:grid-cols-2">
        {personalProjects.slice(0, 4).map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.1}>
            <Card p={p} />
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href={artstation}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-fg transition hover:border-accent hover:text-accent"
        >
          View more on ArtStation ↗
        </a>
      </div>
    </section>
  );
}
