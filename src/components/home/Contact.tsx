import { profile } from "@/data/site";
import { Reveal } from "../Reveal";
import { TextReveal } from "../TextReveal";

export function Contact() {
  const links = [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "ArtStation", href: profile.artstation },
    { label: "Download CV", href: profile.cv },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-line">
      {/* soft light rising from the bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
        style={{ background: "radial-gradient(60% 80% at 50% 100%, rgba(0,180,216,0.22), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-[1600px] px-5 pb-10 pt-32 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Contact</p>
          <TextReveal as="h2" by="words" delay={0.2} className="mt-6 text-5xl font-semibold tracking-tight md:text-8xl">
            Let&apos;s <span className="light-up">light up</span> <span className="font-script text-[1.15em] font-normal tracking-normal">your next shot.</span>
          </TextReveal>
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-block border-b border-accent pb-1 text-xl transition hover:text-accent md:text-3xl"
          >
            {profile.email}
          </a>
        </Reveal>

        <div className="mt-32 flex flex-col justify-between gap-6 font-mono text-xs uppercase tracking-[0.2em] text-muted md:flex-row md:items-center">
          <ul className="flex flex-wrap gap-6">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-accent"
                >
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
          <p>
            © {profile.name} · {profile.role} · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
