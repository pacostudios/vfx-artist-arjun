import { path, profile, skills, tools } from "@/data/site";
import { Frame } from "../Frame";
import { Reveal } from "../Reveal";
import { SectionLabel } from "../SectionLabel";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1600px] px-5 py-32 md:px-10">
      <SectionLabel index="03">About</SectionLabel>

      <div className="grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <Frame media={profile.portrait} ratio="4/5" hint="/public/portrait.jpg" sizes="(min-width: 768px) 33vw, 100vw" />
        </Reveal>

        <div className="md:col-span-7 md:col-start-6">
          <Reveal>
            <p className="text-3xl leading-tight tracking-tight md:text-5xl">
              {profile.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 space-y-5 text-fg/70 md:text-lg">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          {/* Career path */}
          <Reveal delay={0.15}>
            <ol className="relative mt-16 space-y-10 border-l border-line pl-8">
              {path.map((step, i) => (
                <li key={step.where} className="relative">
                  <span
                    className={`absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-accent shadow-[0_0_16px_4px_rgba(0,180,216,0.6)]" : "bg-muted/60"}`}
                  />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{step.when}</p>
                  <p className="mt-1 text-xl font-medium">
                    {step.what} <span className="text-muted">— {step.where}</span>
                  </p>
                  {step.note && <p className="mt-1 text-sm text-fg/60">{step.note}</p>}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-16 grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">Toolkit</h3>
                <ul className="flex flex-wrap gap-2">
                  {tools.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-sm">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">Disciplines</h3>
                <ul className="space-y-1 text-sm text-fg/70">
                  {skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
