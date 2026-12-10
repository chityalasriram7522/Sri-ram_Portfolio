import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import portrait from "@/assets/ChatGPT Image Jun 20, 2026, 09_29_50 PM-Photoroom.png";
import resume from "@/assets/SRIRAM_RESUME_AI.pdf";
import { NycSkylineOverlay } from "./SpiderBackdrop";

export function Hero() {
  return (
    <section
      id="home"
      className="halftone-bg relative flex min-h-screen flex-col justify-between overflow-hidden border-b-2 border-[#111113] bg-[#EAE2D0] pt-24 text-[#111113]"
    >
      <NycSkylineOverlay />

      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-12">
        {/* Left: Bold crimson circle stamp + ink typography matching reference */}
        <div className="relative text-center md:col-span-7 md:text-left">
          {/* Signature crimson circle stamp from reference poster */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="mx-auto mb-6 flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-[#111113] bg-[#B82025] p-3 text-center text-[#F5EFE2] shadow-[5px_5px_0_#111113] md:mx-0"
          >
            <span className="text-[9px] font-black uppercase tracking-[0.22em] opacity-90">
              THE AMAZING
            </span>
            <span className="font-black-display text-lg uppercase leading-none tracking-tight">
              SRI RAM
            </span>
            <span className="mt-1 border-t border-[#F5EFE2]/40 pt-1 text-[8px] font-bold uppercase tracking-[0.18em]">
              ISSUE #01 · 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="chrome-text font-black-display uppercase leading-[0.86] tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 7.2vw, 6.2rem)" }}
          >
            Full Stack
            <br />
            &amp; AI Engineer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mx-auto mt-6 max-w-lg border-l-4 border-[#B82025] bg-[#F5EFE2] px-4 py-3 text-sm font-bold uppercase leading-relaxed tracking-wider text-[#111113] shadow-[4px_4px_0_#111113] md:mx-0"
          >
            Building AI-powered multi-agent systems &amp; scalable full-stack web platforms ✦
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border-2 border-[#111113] bg-[#B82025] px-7 py-3.5 text-xs font-black uppercase tracking-widest text-[#F5EFE2] shadow-[5px_5px_0_#111113] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#133C68] hover:shadow-[7px_7px_0_#111113]"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={resume}
              download="SRIRAM_RESUME_AI.pdf"
              className="inline-flex items-center gap-2 rounded-md border-2 border-[#111113] bg-[#F5EFE2] px-6 py-3.5 text-xs font-black uppercase tracking-widest text-[#111113] shadow-[5px_5px_0_#111113] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111113] hover:text-[#F5EFE2] hover:shadow-[7px_7px_0_#B82025]"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </motion.div>
        </div>

        {/* Right: Framed newsprint-and-ink portrait card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-72 sm:w-80 md:col-span-5 md:w-[360px]"
        >
          <div className="relative overflow-hidden rounded-lg border-[3px] border-[#111113] bg-[#F5EFE2] shadow-[10px_10px_0_#B82025]">
            <div className="halftone-bg pointer-events-none absolute inset-0 z-10 opacity-40" />
            <div className="flex items-center justify-between border-b-2 border-[#111113] bg-[#111113] px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#F5EFE2]">
              <span>DAILY PORTFOLIO</span>
              <span className="text-[#E62429]">NYC · EDITION</span>
            </div>
            <img
              src={portrait}
              alt="Chityala Sri Ram"
              width={896}
              height={1152}
              className="relative z-0 h-[340px] w-full bg-[#EAE2D0] object-cover object-top sm:h-[400px]"
            />
            <div className="border-t-2 border-[#111113] bg-[#B82025] px-4 py-2 text-center text-[11px] font-black uppercase tracking-[0.22em] text-[#F5EFE2]">
              Chityala Sri Ram · Software Engineer
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom collector-edition editorial metadata strip matching poster */}
      <div className="relative z-10 border-t-2 border-[#111113] bg-[#EAE2D0] px-4 py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-[11px] font-black uppercase tracking-[0.22em] text-[#111113]">
          <span className="border-2 border-[#111113] bg-[#111113] px-2.5 py-0.5 text-[#F5EFE2]">
            DAILY BUGLE TECH
          </span>
          <span>JAVA · PYTHON · REACT.JS · LANGGRAPH · GEN AI · AWS</span>
          <span className="text-[#B82025]">TURNING POINT · 2026</span>
        </div>
      </div>
    </section>
  );
}
