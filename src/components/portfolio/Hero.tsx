import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import portrait from "@/assets/ChatGPT Image Jun 20, 2026, 09_29_50 PM-Photoroom.png";
import resume from "@/assets/SRIRAM_RESUME_AI.pdf";
import { NycSkylineOverlay } from "./SpiderBackdrop";
import { useTheme } from "./ThemeContext";

function LightHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.12]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const stampRotate = useTransform(scrollYProgress, [0, 1], [0, -16]);
  const bgBlend = useTransform(scrollYProgress, [0, 1], ["#EAE2D0", "#F5EFE2"]);

  return (
    <motion.section
      ref={heroRef}
      id="home"
      style={{ backgroundColor: bgBlend }}
      className="halftone-bg relative flex min-h-screen flex-col justify-between overflow-hidden border-b-2 border-[#111113] pt-24 text-[#111113]"
    >
      <NycSkylineOverlay />

      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-12">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="will-change-transform relative text-center md:col-span-7 md:text-left"
        >
          <motion.div
            style={{ rotate: stampRotate }}
            initial={{ opacity: 0, scale: 0.84, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.6 }}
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
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="chrome-text font-black-display uppercase leading-[0.86] tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 7.2vw, 6.2rem)" }}
          >
            Full Stack
            <br />
            &amp; AI Engineer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mx-auto mt-6 max-w-lg border-l-4 border-[#B82025] bg-[#F5EFE2] px-4 py-3 text-sm font-bold uppercase leading-relaxed tracking-wider text-[#111113] shadow-[4px_4px_0_#111113] md:mx-0"
          >
            Building AI-powered multi-agent systems &amp; scalable full-stack web platforms ✦
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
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
        </motion.div>

        <motion.div
          style={{ y: cardY, scale: cardScale }}
          initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="will-change-transform relative mx-auto w-72 sm:w-80 md:col-span-5 md:w-[360px]"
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

      <div className="relative z-10 border-t-2 border-[#111113] bg-[#EAE2D0] px-4 py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-[11px] font-black uppercase tracking-[0.22em] text-[#111113]">
          <span className="border-2 border-[#111113] bg-[#111113] px-2.5 py-0.5 text-[#F5EFE2]">
            DAILY BUGLE TECH
          </span>
          <span>JAVA · PYTHON · REACT.JS · LANGGRAPH · GEN AI · AWS</span>
          <span className="text-[#B82025]">SCROLL TO EXPLORE ↓</span>
        </div>
      </div>
    </motion.section>
  );
}

function DarkHero() {
  const darkHeroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: darkScroll } = useScroll({
    target: darkHeroRef,
    offset: ["start start", "end start"],
  });
  const darkHeadlineOpacity = useTransform(darkScroll, [0, 0.65], [1, 0]);
  const darkHeadlineY = useTransform(darkScroll, [0, 0.65], [0, -32]);
  const darkHeadlineFilter = useTransform(
    darkScroll,
    [0, 0.65],
    ["blur(0px)", "blur(14px)"],
  );

  const animatedWords = ["I'm", "Sri", "Ram"];

  return (
    <section
      ref={darkHeroRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pt-28 pb-10"
    >
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/15 blur-[160px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <h1
          aria-label="Hi, I'm Sri Ram"
          style={{ fontSize: "clamp(1.65rem, 8.6vw, 10.5rem)" }}
          className="relative z-0 flex items-center justify-center gap-x-[0.22em] whitespace-nowrap text-center font-black-display uppercase leading-[0.88] tracking-tight"
        >
          <span className="chrome-text inline-block">Hi,</span>
          <motion.span
            style={{
              opacity: darkHeadlineOpacity,
              y: darkHeadlineY,
              filter: darkHeadlineFilter,
            }}
            className="inline-flex items-center gap-x-[0.22em]"
          >
            {animatedWords.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 18, scale: 1.12, filter: "blur(24px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                transition={{
                  duration: 0.95,
                  delay: idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="aurora-hero-text will-change-transform inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.span>
        </h1>

        <div className="relative -mt-4 flex flex-col items-center sm:-mt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="pointer-events-none relative z-10"
          >
            <div className="absolute -inset-8 rounded-full bg-primary/25 blur-3xl" />
            <img
              src={portrait}
              alt="Chityala Sri Ram"
              width={896}
              height={1152}
              className="relative h-[58vw] max-h-[650px] min-h-[300px] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
              }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="z-20 mt-2 max-w-xs text-center text-sm font-bold uppercase leading-relaxed tracking-wider text-muted-foreground sm:absolute sm:left-0 sm:top-1/3 sm:text-left"
          >
            A frontend developer passionate about crafting bold and modern web projects ✦
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="z-20 mt-6 flex flex-wrap items-center justify-start gap-4 sm:absolute sm:left-0 sm:top-[65%] sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              className="gradient-pill inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-primary-foreground"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={resume}
              download="SRIRAM_RESUME_AI.pdf"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-widest text-foreground transition-colors hover:bg-white/10"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Hero() {
  const { isLight } = useTheme();
  return isLight ? <LightHero /> : <DarkHero />;
}
