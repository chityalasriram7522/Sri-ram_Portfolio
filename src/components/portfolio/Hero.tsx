import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import portrait from "@/assets/ChatGPT Image Jun 20, 2026, 09_29_50 PM-Photoroom.png";
import resume from "@/assets/SRIRAM_RESUME_AI.pdf";
import { NycSkylineOverlay } from "./SpiderBackdrop";

export function Hero() {
  return (
    <section
      id="home"
      className="halftone-bg relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#B11E23] pt-24 text-[#F3E7CE]"
    >
      <NycSkylineOverlay />

      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-12">
        {/* Left: Bold vintage comic-poster masthead & typography */}
        <div className="text-center md:col-span-7 md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 border-2 border-[#111113] bg-[#F3E7CE] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.22em] text-[#111113] shadow-[4px_4px_0_#111113]"
          >
            <span className="h-2 w-2 bg-[#B11E23]" />
            The Amazing Portfolio · Vol. 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="chrome-text mt-6 font-black-display uppercase leading-[0.86] tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 7.2vw, 6.2rem)" }}
          >
            Hi, I&apos;m
            <br />
            Sri Ram
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mx-auto mt-6 max-w-lg border-l-4 border-[#111113] bg-[#111113]/25 px-4 py-3 text-sm font-bold uppercase leading-relaxed tracking-wider text-[#F3E7CE] md:mx-0"
          >
            Full Stack Developer &amp; AI Engineer crafting agentic systems &amp; bold modern web platforms ✦
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border-2 border-[#111113] bg-[#F3E7CE] px-7 py-3.5 text-xs font-black uppercase tracking-widest text-[#111113] shadow-[5px_5px_0_#111113] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#133C68] hover:text-[#F3E7CE] hover:shadow-[7px_7px_0_#111113]"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={resume}
              download="SRIRAM_RESUME_AI.pdf"
              className="inline-flex items-center gap-2 rounded-md border-2 border-[#111113] bg-[#111113] px-6 py-3.5 text-xs font-black uppercase tracking-widest text-[#F3E7CE] shadow-[5px_5px_0_#133C68] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#133C68] hover:shadow-[7px_7px_0_#111113]"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </motion.div>
        </div>

        {/* Right: Framed comic-panel portrait card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-72 sm:w-80 md:col-span-5 md:w-[360px]"
        >
          <div className="relative overflow-hidden rounded-lg border-[3px] border-[#111113] bg-[#133C68] shadow-[10px_10px_0_#111113]">
            <div className="halftone-cream pointer-events-none absolute inset-0 z-10" />
            <div className="flex items-center justify-between border-b-2 border-[#111113] bg-[#F3E7CE] px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#111113]">
              <span>DAILY PORTFOLIO</span>
              <span>NYC · EDITION</span>
            </div>
            <img
              src={portrait}
              alt="Chityala Sri Ram"
              width={896}
              height={1152}
              className="relative z-0 h-[340px] w-full object-cover object-top sm:h-[400px]"
            />
            <div className="border-t-2 border-[#111113] bg-[#111113] px-4 py-2 text-center text-[11px] font-black uppercase tracking-[0.22em] text-[#F3E7CE]">
              Full Stack · Generative AI · Agents
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom collector-edition editorial ticker strip matching poster 1 */}
      <div className="relative z-10 border-y-2 border-[#111113] bg-[#111113] px-4 py-3 text-center text-[11px] font-black uppercase tracking-[0.26em] text-[#F3E7CE]">
        TURNING IDEAS INTO INTELLIGENT SOFTWARE • JAVA · PYTHON · REACT · LANGGRAPH · AWS
      </div>
    </section>
  );
}
