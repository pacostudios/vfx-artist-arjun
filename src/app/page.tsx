import { Hero } from "@/components/home/Hero";
import { ReelSection } from "@/components/home/ReelSection";
import { WorkList } from "@/components/home/WorkList";
// Filmography hidden for now — uncomment to bring it back.
// import { Credits } from "@/components/home/Credits";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <ReelSection />
      <WorkList />
      {/* <Credits /> */}
      <About />
      <Contact />
    </main>
  );
}
