import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import portrait from "@/assets/ChatGPT Image Jun 20, 2026, 09_29_50 PM-Photoroom.png";
import resume from "@/assets/SRIRAM_RESUME_AI.pdf";
import { PaperWaveTop } from "./PaperWave";

export function Hero() {
  return (
    <section
      id="home"
      className="crimson-stage relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pt-24 pb-32 text-white"
    >
      {/* 3D layered crimson & white paper-cut ribbons matching reference */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <filter id="heroRibbonShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#2b0305" floodOpacity="0.45" />
          </filter>
        </defs>
        {/* Top coral wave */}
        <path
          d="M-40,120 C220,250 480,30 820,160 C1080,260 1280,100 1480,180 L1480,760 L-40,760 Z"
          fill="#d9383a"
          opacity="0.65"
          filter="url(#heroRibbonShadow)"
        />
        {/* Sweeping white-edged 3D ribbon */}
        <path
          d="M-60,330 C210,160 440,460 760,340 C1040,230 1230,410 1480,290"
          fill="none"
          stroke="#f5f5f7"
          strokeWidth="28"
          filter="url(#heroRibbonShadow)"
        />
        <path
          d="M-60,352 C210,182 440,482 760,362 C1040,252 1230,432 1480,312 L1480,760 L-60,760 Z"
          fill="#b91c1f"
          filter="url(#heroRibbonShadow)"
        />
        {/* Glossy dark crimson floor */}
        <path
          d="M-40,560 C320,510 760,610 1480,530 L1480,760 L-40,760 Z"
          fill="#7a0c0f"
          opacity="0.88"
        />
        {/* Right-side white paper-cut frame */}
        <path
          d="M1260,-20 C1190,170 1380,380 1210,590 C1160,655 1290,740 1480,760 L1480,-20 Z"
          fill="#f5f5f7"
          filter="url(#heroRibbonShadow)"
        />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-12">
        <div className="text-center md:col-span-7 md:text-left">
          <span className="inline-block bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.28em] text-[#9e1316] shadow-md">
            AI &amp; Full-Stack Engineer
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="chrome-text mt-4 font-black-display uppercase leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 6.5vw, 5.5rem)" }}
          >
            Hi, I&apos;m
            <br />
            Sri Ram
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-md text-sm font-semibold uppercase leading-relaxed tracking-wider text-white/90 md:mx-0"
          >
            Crafting AI-powered multi-agent systems &amp; bold modern web platforms ✦
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#dfc082] to-[#b08744] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#191819] shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-0.5"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={resume}
              download="SRIRAM_RESUME_AI.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/15 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#9e1316]"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </motion.div>
        </div>

        {/* Framed portrait gallery card leaning like the reference canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto w-64 sm:w-72 md:col-span-5 md:w-80"
        >
          <div className="paper-cut relative overflow-hidden border-[6px] border-[#191819] bg-gradient-to-b from-[#2b0608] to-[#5a0b0e] shadow-[0_28px_60px_rgba(0,0,0,0.55)]">
            <img
              src={portrait}
              alt="Chityala Sri Ram"
              width={896}
              height={1152}
              className="h-[340px] w-full object-cover object-top sm:h-[400px]"
            />
          </div>
        </motion.div>
      </div>

      <PaperWaveTop fill="#f5f5f7" accent="#ffffff" className="absolute inset-x-0 bottom-0 z-20" />
    </section>
  );
}
