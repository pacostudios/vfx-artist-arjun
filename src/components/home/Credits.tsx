import { filmography } from "@/data/site";
import { Reveal } from "../Reveal";
import { SectionLabel } from "../SectionLabel";
import { TitleMarquee } from "./TitleMarquee";

export function Credits() {
  const titles = filmography.map((f) => f.title);
  return (
    <section id="credits" className="py-32">
      <TitleMarquee titles={titles} className="mb-24" />

      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionLabel index="02">Filmography</SectionLabel>
        <Reveal>
          <table className="w-full text-left">
            <thead className="sr-only">
              <tr>
                <th>Year</th>
                <th>Title</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {filmography.map((f) => (
                <tr key={f.title} className="group border-b border-line align-baseline transition-colors hover:bg-accent/[0.04]">
                  <td className="w-20 py-5 font-mono text-xs text-muted md:w-32">{f.year}</td>
                  <td className="py-5 pr-4 text-lg font-medium group-hover:text-accent md:text-2xl">{f.title}</td>
                  <td className="hidden py-5 text-right font-mono text-xs uppercase tracking-[0.12em] text-muted md:table-cell">
                    {f.role}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
