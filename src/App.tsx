import { MotionConfig } from "motion/react";
import { Navbar } from "@/components/portfolio/Navbar";
import { SpiderBackdrop } from "@/components/portfolio/SpiderBackdrop";
import { SpiderArsenal, WebScrollTracker } from "@/components/portfolio/SpiderArsenal";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { ThemeProvider, useTheme } from "@/components/portfolio/ThemeContext";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";

function PortfolioShell() {
  const { isLight } = useTheme();

  return (
    <main
      className={`relative min-h-screen ${
        isLight ? "bg-[#EAE2D0] text-[#111113]" : "bg-background text-foreground"
      }`}
    >
      <SmoothScroll />
      {isLight && (
        <>
          <WebScrollTracker />
          <SpiderBackdrop />
        </>
      )}
      <Navbar />
      <Hero />
      <About />
      {isLight && <SpiderArsenal />}
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </main>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioShell />
      </ThemeProvider>
    </MotionConfig>
  );
}
