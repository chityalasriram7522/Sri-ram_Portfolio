import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  GraduationCap,
  Code2,
  BarChart3,
  Cloud,
  Bot,
  Sparkles,
  Layers,
  Cpu,
  X,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { useTheme } from "./ThemeContext";

const education = [
  {
    period: "2023 - Present",
    title: "B.Tech Computer Science",
    place: "Malla Reddy Engineering College",
    note: "CGPA: 8.6",
  },
];

type Certification = {
  issuer: string;
  title: string;
  detail: string;
  icon: LucideIcon;
  darkCard: string;
  lightCard: string;
};

const certifications: Certification[] = [
  {
    issuer: "DSA",
    title: "Java Deep Dive",
    detail: "Data structures, algorithmic problem solving, and object-oriented mastery in Java.",
    icon: Code2,
    darkCard: "bg-gradient-to-br from-[#22c55e] to-[#15803d] text-white",
    lightCard: "bg-[#F3E7CE] text-[#111113]",
  },
  {
    issuer: "Cloud",
    title: "Python for AWS",
    detail: "Cloud automation, boto3 scripting, and scalable serverless workflows on AWS.",
    icon: Cloud,
    darkCard: "bg-gradient-to-br from-[#06b6d4] to-[#0e7490] text-white",
    lightCard: "bg-[#133C68] text-[#F5EFE2]",
  },
  {
    issuer: "Agentic AI",
    title: "Oracle Agentic AI",
    detail: "Multi-step reasoning agents, tool orchestration, and enterprise AI workflows.",
    icon: Bot,
    darkCard: "bg-gradient-to-br from-[#1677ff] to-[#1d4ed8] text-white",
    lightCard: "bg-[#B11E23] text-[#F5EFE2]",
  },
  {
    issuer: "Deloitte",
    title: "Data Analytics",
    detail: "Data modeling, diagnostic analytics, and business insight visualization.",
    icon: BarChart3,
    darkCard: "bg-gradient-to-br from-[#8b5cf6] to-[#5b21b6] text-white",
    lightCard: "bg-[#F5EFE2] text-[#111113]",
  },
  {
    issuer: "TechAugusta",
    title: "Python Certification",
    detail: "Core Python programming, backend scripting, and clean modular architecture.",
    icon: Code2,
    darkCard: "bg-gradient-to-br from-[#facc15] to-[#ca8a04] text-[#111113]",
    lightCard: "bg-[#111113] text-[#F3E7CE]",
  },
  {
    issuer: "Infosys Springboard",
    title: "Prompt Engineering",
    detail: "Structured prompting, few-shot design, and reliable LLM output patterns.",
    icon: Sparkles,
    darkCard: "bg-gradient-to-br from-[#f97316] to-[#c2410c] text-white",
    lightCard: "bg-[#F3E7CE] text-[#111113]",
  },
  {
    issuer: "Infosys Springboard",
    title: "Full Stack Development",
    detail: "End-to-end web engineering across frontend interfaces, APIs, and databases.",
    icon: Layers,
    darkCard: "bg-gradient-to-br from-[#ec4899] to-[#be185d] text-white",
    lightCard: "bg-[#B11E23] text-[#F5EFE2]",
  },
  {
    issuer: "NVIDIA",
    title: "AI For All: From Basics to GenAI Practice",
    detail: "Foundational deep learning concepts through practical generative AI applications.",
    icon: Cpu,
    darkCard: "bg-gradient-to-br from-[#ef4444] to-[#991b1b] text-white",
    lightCard: "bg-[#133C68] text-[#F5EFE2]",
  },
];

export function Education() {
  const { isLight } = useTheme();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [startOffset, setStartOffset] = useState(0);

  const total = certifications.length;
  const orderedIndices = Array.from({ length: total }, (_, k) => (startOffset + k) % total);
  const dockedIndices =
    selectedIndex === null ? orderedIndices : orderedIndices.filter((idx) => idx !== selectedIndex);

  const shiftStack = (delta: number) =>
    setStartOffset((prev) => ((prev + delta) % total + total) % total);

  const selectedCert = selectedIndex !== null ? certifications[selectedIndex] : null;

  return (
    <section
      id="education"
      className={`relative px-4 py-24 ${
        isLight
          ? "halftone-bg border-b-2 border-[#111113] bg-[#F3E7CE] text-[#111113]"
          : ""
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle index="04 / Education" outline="Education" highlight="& Certs" />

        <div className="mt-12 grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Education Timeline */}
          <div className="lg:col-span-5">
            <h2
              className={`mb-8 font-display text-3xl sm:text-4xl ${
                isLight ? "font-black uppercase" : "font-semibold"
              }`}
            >
              Education{" "}
              <span className={isLight ? "text-[#B11E23]" : "text-gradient"}>Timeline</span>
            </h2>
            <div
              className={`relative pl-8 ${
                isLight ? "border-l-2 border-[#111113]" : "border-l border-white/10"
              }`}
            >
              {education.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative pb-8"
                >
                  <span
                    className={
                      isLight
                        ? "absolute -left-[43px] flex h-8 w-8 items-center justify-center rounded-md border-2 border-[#111113] bg-[#B11E23] text-[#F3E7CE] shadow-[3px_3px_0_#111113]"
                        : "absolute -left-[42px] flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground glow"
                    }
                  >
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <span
                    className={`text-xs uppercase tracking-widest ${
                      isLight ? "font-black text-[#133C68]" : "font-medium text-primary"
                    }`}
                  >
                    {item.period}
                  </span>
                  <h3
                    className={`mt-2 font-display text-xl ${
                      isLight ? "font-black" : "font-semibold"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1 ${
                      isLight ? "font-medium text-[#3b373b]" : "text-muted-foreground"
                    }`}
                  >
                    {item.place}
                  </p>
                  <span
                    className={
                      isLight
                        ? "mt-3 inline-block border-2 border-[#111113] bg-[#111113] px-3 py-1 text-xs font-black uppercase tracking-wider text-[#F3E7CE]"
                        : "mt-3 inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                    }
                  >
                    {item.note}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Doubloon-style Tapered Wallet Stack + Pop-Out Card */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2
                  className={`font-black-display text-3xl uppercase tracking-wide sm:text-4xl ${
                    isLight ? "text-[#B11E23]" : "text-gradient"
                  }`}
                >
                  Certifications
                </h2>
                <p
                  className={`mt-1 text-xs uppercase tracking-widest ${
                    isLight ? "font-bold text-[#111113]/75" : "text-muted-foreground"
                  }`}
                >
                  Drag stack or tap any card to open
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => shiftStack(-1)}
                  aria-label="Rotate cards up"
                  className={
                    isLight
                      ? "rounded-md border-2 border-[#111113] bg-[#F5EFE2] p-2 text-[#111113] shadow-[3px_3px_0_#111113] transition-colors hover:bg-[#B11E23] hover:text-[#F5EFE2]"
                      : "glass rounded-full p-2.5 text-foreground transition-colors hover:bg-white/10"
                  }
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => shiftStack(1)}
                  aria-label="Rotate cards down"
                  className={
                    isLight
                      ? "rounded-md border-2 border-[#111113] bg-[#F5EFE2] p-2 text-[#111113] shadow-[3px_3px_0_#111113] transition-colors hover:bg-[#B11E23] hover:text-[#F5EFE2]"
                      : "glass rounded-full p-2.5 text-foreground transition-colors hover:bg-white/10"
                  }
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mx-auto max-w-md">
              {/* Popped-out active certification card */}
              <AnimatePresence mode="popLayout">
                {selectedCert && selectedIndex !== null && (
                  <motion.div
                    key={`selected-${selectedIndex}`}
                    layoutId={`cert-card-${selectedIndex}`}
                    initial={{ opacity: 0, y: 26, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className={`relative mb-5 overflow-hidden rounded-3xl p-6 shadow-2xl ${
                      isLight
                        ? `border-[3px] border-[#111113] shadow-[8px_8px_0_#111113] ${selectedCert.lightCard}`
                        : `border border-white/20 ${selectedCert.darkCard}`
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-xs font-black uppercase tracking-[0.22em] opacity-85">
                        {selectedCert.issuer}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(null)}
                        aria-label="Close certification card"
                        className="rounded-full bg-black/20 p-1.5 transition-colors hover:bg-black/35"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center gap-4">
                      <span className="font-black-display text-5xl leading-none">
                        {String(selectedIndex + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-black leading-snug">
                          {selectedCert.title}
                        </h3>
                        <p className="mt-1.5 text-xs font-medium leading-relaxed opacity-90">
                          {selectedCert.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tapered vertical wallet stack (drag to scroll cards, click any card to pop up) */}
              <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={0.14}
                onDragEnd={(_, info) => {
                  if (info.offset.y < -30 || info.velocity.y < -240) {
                    shiftStack(1);
                  } else if (info.offset.y > 30 || info.velocity.y > 240) {
                    shiftStack(-1);
                  }
                }}
                className="flex cursor-grab flex-col items-center pt-2 active:cursor-grabbing"
              >
                {dockedIndices.map((idx, pos) => {
                  const cert = certifications[idx];
                  const Icon = cert.icon;
                  const count = dockedIndices.length;
                  // Taper width from top (narrower) to bottom (full width) just like the video
                  const widthScale = 0.78 + (pos / Math.max(1, count - 1)) * 0.22;
                  const isBottomCard = pos === count - 1;

                  return (
                    <motion.button
                      key={`dock-${idx}`}
                      layout
                      layoutId={`cert-card-${idx}`}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      style={{
                        width: `${Math.round(widthScale * 100)}%`,
                        zIndex: pos + 1,
                        marginTop: pos === 0 ? 0 : selectedCert ? -22 : -26,
                      }}
                      className={`group relative flex items-center justify-between gap-3 rounded-2xl px-5 text-left shadow-[0_-4px_18px_rgba(0,0,0,0.35)] transition-shadow ${
                        isBottomCard ? "py-5" : "pt-3.5 pb-7"
                      } ${
                        isLight
                          ? `border-2 border-[#111113] ${cert.lightCard}`
                          : `border border-white/15 ${cert.darkCard}`
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 shrink-0 opacity-90" />
                          <span className="truncate text-[11px] font-black uppercase tracking-widest opacity-85">
                            {cert.issuer}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate font-display text-sm font-bold sm:text-base">
                          {cert.title}
                        </p>
                      </div>
                      <span className="shrink-0 font-black-display text-2xl leading-none opacity-90">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </motion.button>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
