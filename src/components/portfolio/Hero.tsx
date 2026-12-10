import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import portrait from "@/assets/ChatGPT Image Jun 20, 2026, 09_29_50 PM-Photoroom.png";
import resume from "@/assets/SRIRAM_RESUME_AI.pdf";
import { PaperWaveTop } from "./PaperWave";

export function Hero() {
  return (
    <section
      id="home"
      className="crimson-stage relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pt-28 pb-24 text-white"
    >
      {/* 3D layered crimson paper-cut waves */}
      <svg
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
        aria-hidden="true"
      >
        <defs>
          <filter id="heroWaveShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#2b0305" floodOpacity="0.45" />
          </filter>
        </defs>
        <path
          d="M-60,180 C240,340 520,60 880,220 C1150,340 1320,170 1500,260 L1500,760 L-60,760 Z"
          fill="#b91c1f"
          filter="url(#heroWaveShadow)"
        />
        <path
          d="M-60,340 C260,180 560,460 920,300 C1200,180 1350,360 1500,290"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="12"
          filter="url(#heroWaveShadow)"
        />
        <path
          d="M-60,420 C310,560 640,280 990,440 C1240,550 1380,410 1500,480 L1500,760 L-60,760 Z"
          fill="#8c1114"
          filter="url(#heroWaveShadow)"
        />
      </svg>

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Big chrome headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-0 whitespace-nowrap text-center font-black-display uppercase leading-[0.85] tracking-tight chrome-text"
          style={{ fontSize: "clamp(1.75rem, 9vw, 11rem)" }}
        >
          Hi, I'm Sri Ram
        </motion.h1>

        {/* Layered photo + side content */}
        <div className="relative -mt-4 flex flex-col items-center sm:-mt-10">
          {/* Portrait */}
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
//   style={{
//   WebkitMaskImage:
//     "radial-gradient(ellipse at bottom, black 75%, transparent 100%)",
//   maskImage:
//     "radial-gradient(ellipse at bottom, black 75%, transparent 100%)",
     
// }}
style={{
    WebkitMaskImage:
      "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
    maskImage:
      "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
  }}
/>
          </motion.div>

          {/* description bottom-left */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="z-20 mt-2 max-w-xs text-center text-sm font-bold uppercase leading-relaxed tracking-wider text-white/85 sm:absolute sm:left-0 sm:top-1/3 sm:text-left"
          >
            A frontend developer passionate about crafting bold and modern web projects ✦
          </motion.p>

          {/* CTA bottom-left side-by-side */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="z-20 mt-6 flex flex-wrap items-center justify-start gap-4 sm:absolute sm:left-0 sm:top-[65%] sm:flex-row sm:items-center"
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
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#9e1316]"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </motion.div>
        </div>
      </div>

      <PaperWaveTop fill="#f7f6f7" accent="#ffffff" className="absolute inset-x-0 bottom-0 z-20" />
    </section>
  );
}
