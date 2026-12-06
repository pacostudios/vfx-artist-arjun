import { Hero } from "@/components/home/Hero";
import { ReelSection } from "@/components/home/ReelSection";
import { WorkList } from "@/components/home/WorkList";
import { TitleMarquee } from "@/components/home/TitleMarquee";
import { PersonalProjects } from "@/components/home/PersonalProjects";
// Filmography hidden for now — uncomment to bring it back.
// import { Credits } from "@/components/home/Credits";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { projects } from "@/data/site";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <ReelSection />
      <WorkList />
      <TitleMarquee titles={projects.map((p) => p.title)} />
      <PersonalProjects />
      {/* <Credits /> */}
      <Contact />
    </main>
  );
}
