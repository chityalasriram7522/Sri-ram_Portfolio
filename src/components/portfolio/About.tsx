import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CarvedRedBlob } from "./PaperWave";

const focusTags = ["JAVA", "PYTHON", "REACT.JS", "GEN AI", "AI AGENTS"];

const highlights = [
  { value: "5+", label: "Live Projects" },
  { value: "8+", label: "Certifications" },
  { value: "8.6", label: "B.Tech CGPA" },
  { value: "6+", label: "AI Agents Built" },
  { value: "Full", label: "Stack & RAG" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#f5f5f7] px-4 py-20">
      <div className="relative mx-auto max-w-5xl text-center">
        <span className="inline-block border border-[#1b1a1d]/70 px-3 py-1 text-[10px] font-black uppercase tracking-[0.28em] text-[#1b1a1d]">
          01 / About Me
        </span>

        {/* Sharp rectangular outlined tags matching reference */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {focusTags.map((tag) => (
            <span
              key={tag}
              className="border border-[#1b1a1d]/30 bg-white px-4 py-1.5 text-xs font-semibold tracking-widest text-[#1b1a1d]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Carved crimson organic blob cutout with stats */}
        <CarvedRedBlob>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-5">
            {highlights.map((item) => (
              <div key={item.label} className="text-center">
                <div className="font-black-display text-3xl text-white sm:text-4xl">
                  {item.value}
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-white/80">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </CarvedRedBlob>

        {/* Two-part outlined split box matching reference */}
        <div className="mx-auto mt-6 inline-grid grid-cols-2 border border-[#1b1a1d]/75 bg-white">
          <a
            href="#projects"
            className="border-r border-[#1b1a1d]/75 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.22em] text-[#1b1a1d] transition-colors hover:bg-[#1b1a1d] hover:text-white"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.22em] text-[#9e1316] transition-colors hover:bg-[#9e1316] hover:text-white"
          >
            Contact Me
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-8 max-w-2xl text-sm font-medium leading-relaxed text-[#464144] sm:text-base"
        >
          Aspiring Software Engineer passionate about building technology that solves real-world problems. I enjoy turning ideas into practical applications, from AI-powered multi-agent systems and intelligent assistants to full-stack web platforms. Experienced in working with Java, Python, React.js, SQL, Generative AI, RAG, and AI Agents. I believe in learning by building, experimenting with emerging technologies, and continuously improving my problem-solving skills. Always curious about how technology can create smarter and more meaningful solutions.
          <br />
          <br />
          <span className="font-bold text-[#9e1316]">
            I don&apos;t just learn technology; I enjoy building with it!
          </span>
        </motion.p>
      </div>
    </section>
  );
}
