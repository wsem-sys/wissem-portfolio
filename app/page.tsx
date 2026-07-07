import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Roadmap } from "@/components/sections/roadmap";
import { Skills } from "@/components/sections/skills";
import { WissemAI } from "@/components/sections/wissem-ai";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <WissemAI />
      <Roadmap />
      <Contact />
    </>
  );
}
