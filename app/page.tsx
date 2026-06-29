import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { About } from "@/sections/about";
import { Contact } from "@/sections/contact";
import { Experience } from "@/sections/experience";
import { GithubStats } from "@/sections/github-stats";
import { Hero } from "@/sections/hero";
import { Projects } from "@/sections/projects";
import { Services } from "@/sections/services";
import { Skills } from "@/sections/skills";
import { TechStack } from "@/sections/tech-stack";
import { Testimonials } from "@/sections/testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Testimonials />
        <TechStack />
        <GithubStats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
