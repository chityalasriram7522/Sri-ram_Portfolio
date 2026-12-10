import { useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

function WebShooterIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
      <rect
        x="14"
        y="22"
        width="36"
        height="22"
        rx="4"
        fill="#F5EFE2"
        stroke="#111113"
        strokeWidth="2.5"
      />
      <rect
        x="22"
        y="14"
        width="20"
        height="10"
        rx="2"
        fill="#B82025"
        stroke="#111113"
        strokeWidth="2.5"
      />
      <circle cx="32" cy="33" r="6" fill="#133C68" stroke="#111113" strokeWidth="2.5" />
      <path d="M18 44V52M27 44V54M37 44V54M46 44V52" stroke="#111113" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M32 14L32 4M32 4L26 9M32 4L38 9" stroke="#B82025" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SpiderTracerIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="22" stroke="#111113" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="32" cy="32" r="13" fill="#B82025" stroke="#111113" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="4" fill="#F5EFE2" stroke="#111113" strokeWidth="2" />
      <path
        d="M32 19V11M32 53V45M19 32H11M53 32H45M23 23L17 17M47 47L41 41M41 23L47 17M17 47L23 41"
        stroke="#111113"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ElectricWebIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
      <polygon
        points="35,6 16,35 30,35 25,58 48,27 33,27"
        fill="#133C68"
        stroke="#111113"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M10 18L20 22M10 46L18 42M54 18L44 22M54 46L44 42"
        stroke="#B82025"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WebWingIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
      <path
        d="M8 18C22 18 32 28 32 50C32 28 42 18 56 18C52 38 42 50 32 54C22 50 12 38 8 18Z"
        fill="#F5EFE2"
        stroke="#111113"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 52L14 22M32 52L22 20M32 52L42 20M32 52L50 22"
        stroke="#111113"
        strokeWidth="1.8"
      />
      <path
        d="M15 32C22 36 42 36 49 32M19 41C25 44 39 44 45 41"
        stroke="#B82025"
        strokeWidth="2"
      />
    </svg>
  );
}

function SpiderSenseSquiggles({ active }: { active: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 120 28"
      className="h-5 w-24"
      fill="none"
      initial={false}
      animate={{ opacity: active ? 1 : 0.28, scale: active ? 1.06 : 1 }}
      transition={{ duration: 0.25 }}
      aria-hidden="true"
    >
      <path
        d="M4 20L12 8L20 20L28 8L36 20M84 20L92 8L100 20L108 8L116 20"
        stroke="#B82025"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

const gadgets = [
  {
    code: "MK-I // GAUNTLET",
    name: "Web-Shooters",
    spec: "Rapid Full-Stack Delivery",
    detail: "Pressurized React, TypeScript & FastAPI builds launched with zero drag.",
    Icon: WebShooterIcon,
  },
  {
    code: "MK-II // BEACON",
    name: "Spider-Tracers",
    spec: "RAG & Agentic Telemetry",
    detail: "LangGraph multi-agent routing, ChromaDB vector recall & SQL memory.",
    Icon: SpiderTracerIcon,
  },
  {
    code: "MK-III // SURGE",
    name: "Taser-Web Arc",
    spec: "Real-Time Event Streams",
    detail: "Socket.io live GPS tracking, webhooks & instant state synchronization.",
    Icon: ElectricWebIcon,
  },
  {
    code: "MK-IV // GLIDE",
    name: "Web-Wings",
    spec: "Cloud & Scalable Infra",
    detail: "Dockerized APIs, AWS deployment pipelines & edge-cached frontends.",
    Icon: WebWingIcon,
  },
];

export function WebScrollTracker() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1.5 bg-[#111113]/20">
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="relative h-full bg-[#B82025] shadow-[0_1px_0_#111113]"
      >
        <span className="absolute -right-2 -top-1.5 h-4 w-4 rounded-full border-2 border-[#111113] bg-[#F5EFE2]" />
      </motion.div>
    </div>
  );
}

export function SpiderArsenal() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      aria-label="Spider-Tech Engineering Arsenal"
      className="halftone-cream relative overflow-hidden border-b-2 border-[#111113] bg-[#133C68] px-4 py-16 text-[#F5EFE2]"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div>
            <span className="inline-block border-2 border-[#111113] bg-[#B82025] px-3 py-1 text-[10px] font-black uppercase tracking-[0.25em] text-[#F5EFE2] shadow-[3px_3px_0_#111113]">
              PARKER LABS // TECH ARSENAL
            </span>
            <h2 className="chrome-text-cream mt-3 font-black-display text-2xl uppercase tracking-wide sm:text-4xl">
              Engineering Gear &amp; Capabilities
            </h2>
          </div>
          <SpiderSenseSquiggles active={activeIndex !== null} />
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gadgets.map((gadget, i) => {
            const { Icon } = gadget;
            const isActive = activeIndex === i;
            return (
              <motion.button
                key={gadget.name}
                type="button"
                onClick={() => setActiveIndex(i)}
                onMouseEnter={() => setActiveIndex(i)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative overflow-hidden rounded-lg border-2 border-[#111113] p-5 text-left transition-all ${
                  isActive
                    ? "-translate-x-0.5 -translate-y-0.5 bg-[#F5EFE2] text-[#111113] shadow-[8px_8px_0_#B82025]"
                    : "bg-[#EAE2D0] text-[#111113] shadow-[5px_5px_0_#111113] hover:-translate-x-0.5 hover:-translate-y-0.5"
                }`}
              >
                {/* Animated web-shot streak on active gadget */}
                {isActive && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    style={{ transformOrigin: "0% 50%" }}
                    className="absolute inset-x-0 top-0 h-1.5 bg-[#B82025]"
                  />
                )}

                <div className="flex items-start justify-between gap-2">
                  <span className="border border-[#111113] bg-[#111113] px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-[#F5EFE2]">
                    {gadget.code}
                  </span>
                  <motion.div
                    animate={isActive ? { rotate: [0, -6, 6, 0] } : { rotate: 0 }}
                    transition={{ duration: 0.45 }}
                  >
                    <Icon />
                  </motion.div>
                </div>

                <h3 className="mt-4 font-black-display text-lg uppercase tracking-wide text-[#111113]">
                  {gadget.name}
                </h3>
                <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-[#B82025]">
                  {gadget.spec}
                </p>
                <p className="mt-2.5 text-xs font-medium leading-relaxed text-[#2d292d]">
                  {gadget.detail}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
