import { Navbar } from "@/components/portfolio/Navbar";
import { SpiderBackdrop } from "@/components/portfolio/SpiderBackdrop";
import { SpiderArsenal, WebScrollTracker } from "@/components/portfolio/SpiderArsenal";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";

export default function App() {
  return (
    <main className="relative min-h-screen bg-[#EAE2D0] text-[#111113]">
      <WebScrollTracker />
      <SpiderBackdrop />
      <Navbar />
      <Hero />
      <About />
      <SpiderArsenal />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </main>
  );
}