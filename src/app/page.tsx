import { Hero } from "@/components/home/Hero";
import { WorkList } from "@/components/home/WorkList";
import { Credits } from "@/components/home/Credits";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <WorkList />
      <Credits />
      <About />
      <Contact />
    </main>
  );
}
