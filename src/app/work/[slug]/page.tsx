import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, projects } from "@/data/site";
import { Parallax } from "@/components/Parallax";
import { Frame } from "@/components/Frame";
import { Reveal } from "@/components/Reveal";
import { TextReveal } from "@/components/TextReveal";
import { BeforeAfter } from "@/components/work/BeforeAfter";
import { PassViewer } from "@/components/work/PassViewer";
import { Contact } from "@/components/home/Contact";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: `${project.title} — ${profile.name}`, description: project.summary } : {};
}

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <>
      <Suspense fallback={<main className="min-h-screen pt-28" />}>
        <ProjectContent params={params} />
      </Suspense>
      <Contact />
    </>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="pt-28">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Link href="/#work" className="font-mono text-xs uppercase tracking-[0.2em] text-muted hover:text-accent">
          ← All work
        </Link>

        <TextReveal as="h1" by="chars" start="top 95%" className="mt-10 text-5xl font-semibold tracking-tight md:text-8xl">
          {p.title}
        </TextReveal>

        <Reveal delay={0.1}>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-line py-6 font-mono text-xs uppercase tracking-[0.15em] md:grid-cols-4">
            {[
              ["Role", p.role],
              ["Studio", p.studio],
              ["Year", p.year],
              ["Software", p.software.join(", ")],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted">{k}</dt>
                <dd className="mt-2 normal-case tracking-normal text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-12 max-w-[1600px] px-5 md:px-10">
        <Parallax amount={6}>
          <Frame media={p.cover} priority hint={`/public/work/${p.slug}/cover.jpg`} />
        </Parallax>
      </Reveal>

      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent md:col-span-3">Breakdown</p>
        <div className="space-y-5 text-lg text-fg/75 md:col-span-7">
          <p className="text-2xl text-fg">{p.summary}</p>
          {p.story.map((s) => (
            <p key={s}>{s}</p>
          ))}
        </div>
      </div>

      {p.beforeAfter && (
        <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10">
          <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Drag to compare — {p.beforeAfter.beforeLabel} / {p.beforeAfter.afterLabel}
          </h2>
          <BeforeAfter {...p.beforeAfter} />
        </section>
      )}

      {p.passes && (
        <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10">
          <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">Light rig — toggle the passes</h2>
          <PassViewer passes={p.passes} />
        </section>
      )}

      {p.gallery.length > 0 && (
        <section className="mx-auto grid max-w-[1600px] gap-4 px-5 pb-32 md:grid-cols-2 md:px-10">
          {p.gallery.map((m, i) => (
            <Reveal key={i} delay={(i % 2) * 0.1} className={i % 3 === 0 ? "md:col-span-2" : ""}>
              <Frame media={m} sizes={i % 3 === 0 ? "100vw" : "50vw"} />
            </Reveal>
          ))}
        </section>
      )}

      <Link
        href={`/work/${next.slug}`}
        className="group block border-t border-line py-24 text-center transition hover:bg-accent/[0.04]"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Next project</span>
        <span className="mt-4 block text-4xl font-semibold tracking-tight transition group-hover:text-accent md:text-7xl">
          {next.title} →
        </span>
      </Link>
    </main>
  );
}
