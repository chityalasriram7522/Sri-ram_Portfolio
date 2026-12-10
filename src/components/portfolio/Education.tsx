import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll } from "motion/react";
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
  RotateCw,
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
  skills: string[];
  icon: LucideIcon;
  darkCard: string;
  lightCard: string;
};

const certifications: Certification[] = [
  {
    issuer: "DSA",
    title: "Java Deep Dive",
    detail: "Data structures, algorithmic problem solving, and object-oriented mastery in Java.",
    skills: ["Java", "Algorithms", "Data Structures"],
    icon: Code2,
    darkCard: "bg-gradient-to-br from-[#22c55e]/35 via-[#15803d]/25 to-white/[0.06] text-white",
    lightCard: "bg-[#F3E7CE]/75 text-[#111113]",
  },
  {
    issuer: "Cloud",
    title: "Python for AWS",
    detail: "Cloud automation, boto3 scripting, and scalable serverless workflows on AWS.",
    skills: ["AWS", "Python", "Cloud Automation"],
    icon: Cloud,
    darkCard: "bg-gradient-to-br from-[#06b6d4]/35 via-[#0e7490]/25 to-white/[0.06] text-white",
    lightCard: "bg-[#133C68]/80 text-[#F5EFE2]",
  },
  {
    issuer: "Agentic AI",
    title: "Oracle Agentic AI",
    detail: "Multi-step reasoning agents, tool orchestration, and enterprise AI workflows.",
    skills: ["AI Agents", "Tool Calling", "Orchestration"],
    icon: Bot,
    darkCard: "bg-gradient-to-br from-[#1677ff]/40 via-[#1d4ed8]/25 to-white/[0.06] text-white",
    lightCard: "bg-[#B11E23]/80 text-[#F5EFE2]",
  },
  {
    issuer: "Deloitte",
    title: "Data Analytics",
    detail: "Data modeling, diagnostic analytics, and business insight visualization.",
    skills: ["Analytics", "SQL", "Data Modeling"],
    icon: BarChart3,
    darkCard: "bg-gradient-to-br from-[#8b5cf6]/40 via-[#5b21b6]/25 to-white/[0.06] text-white",
    lightCard: "bg-[#F5EFE2]/75 text-[#111113]",
  },
  {
    issuer: "TechAugusta",
    title: "Python Certification",
    detail: "Core Python programming, backend scripting, and clean modular architecture.",
    skills: ["Python", "OOP", "Scripting"],
    icon: Code2,
    darkCard: "bg-gradient-to-br from-[#facc15]/35 via-[#ca8a04]/25 to-white/[0.06] text-white",
    lightCard: "bg-[#111113]/82 text-[#F3E7CE]",
  },
  {
    issuer: "Infosys Springboard",
    title: "Prompt Engineering",
    detail: "Structured prompting, few-shot design, and reliable LLM output patterns.",
    skills: ["Generative AI", "Prompting", "LLMs"],
    icon: Sparkles,
    darkCard: "bg-gradient-to-br from-[#f97316]/35 via-[#c2410c]/25 to-white/[0.06] text-white",
    lightCard: "bg-[#F3E7CE]/75 text-[#111113]",
  },
  {
    issuer: "Infosys Springboard",
    title: "Full Stack Development",
    detail: "End-to-end web engineering across frontend interfaces, APIs, and databases.",
    skills: ["React", "Node.js", "REST APIs"],
    icon: Layers,
    darkCard: "bg-gradient-to-br from-[#ec4899]/35 via-[#be185d]/25 to-white/[0.06] text-white",
    lightCard: "bg-[#B11E23]/80 text-[#F5EFE2]",
  },
  {
    issuer: "NVIDIA",
    title: "AI For All: From Basics to GenAI Practice",
    detail: "Foundational deep learning concepts through practical generative AI applications.",
    skills: ["Deep Learning", "GenAI", "Neural Nets"],
    icon: Cpu,
    darkCard: "bg-gradient-to-br from-[#ef4444]/35 via-[#991b1b]/25 to-white/[0.06] text-white",
    lightCard: "bg-[#133C68]/80 text-[#F5EFE2]",
  },
];

export function Education() {
  const { isLight } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const pointerStartY = useRef<number | null>(null);
  const lastWheelAt = useRef(0);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [manualOffset, setManualOffset] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 35%", "end 85%"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      const next = Math.min(
        certifications.length - 1,
        Math.max(0, Math.floor(latest * certifications.length)),
      );
      setScrollOffset(next);
    });
  }, []);

  const total = certifications.length;
  const startOffset = ((scrollOffset + manualOffset) % total + total) % total;
  const orderedIndices = Array.from({ length: total }, (_, k) => (startOffset + k) % total);
  const dockedIndices =
    selectedIndex === null ? orderedIndices : orderedIndices.filter((idx) => idx !== selectedIndex);

  const shiftStack = (delta: number) => {
    setManualOffset((prev) => prev + delta);
  };

  const openCard = (idx: number) => {
    if (selectedIndex === idx) {
      setIsCardFlipped((f) => !f);
      return;
    }
    setSelectedIndex(idx);
    setIsCardFlipped(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartY.current === null) return;
    const dy = e.clientY - pointerStartY.current;
    pointerStartY.current = null;
    if (Math.abs(dy) > 28) {
      shiftStack(dy < 0 ? 1 : -1);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastWheelAt.current < 160) return;
    if (Math.abs(e.deltaY) < 12) return;
    lastWheelAt.current = now;
    shiftStack(e.deltaY > 0 ? 1 : -1);
  };

  const selectedCert = selectedIndex !== null ? certifications[selectedIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="education"
      className={`relative px-4 py-24 lg:min-h-[165vh] ${
        isLight
          ? "halftone-bg border-b-2 border-[#111113] bg-[#F3E7CE] text-[#111113]"
          : ""
      }`}
    >
      <div className="mx-auto max-w-6xl lg:sticky lg:top-24">
        <SectionTitle index="04 / Education" outline="Education" highlight="& Certs" />

        <div className="mt-10 grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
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

          {/* Right: Tapered Wallet Stack + 3D Flipping Card */}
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
                  Scroll or tap any card to pop &amp; flip
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => shiftStack(-1)}
                  aria-label="Flip previous card"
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
                  aria-label="Flip next card"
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

            <div className="mx-auto max-w-md" style={{ perspective: 1200 }}>
              {/* Popped-out 3D flippable certification card */}
              <AnimatePresence mode="wait">
                {selectedCert && selectedIndex !== null && (
                  <motion.div
                    key={`selected-${selectedIndex}`}
                    initial={{ opacity: 0, rotateX: -75, y: 36, scale: 0.9 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                    exit={{ opacity: 0, rotateX: 65, y: 24, scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    className="mb-5"
                    style={{ perspective: 1200 }}
                  >
                    <motion.div
                      onClick={() => setIsCardFlipped((f) => !f)}
                      animate={{ rotateY: isCardFlipped ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 240, damping: 22 }}
                      style={{ transformStyle: "preserve-3d" }}
                      className="relative min-h-[190px] w-full cursor-pointer"
                    >
                      {/* Card Front */}
                      <div
                        style={{ backfaceVisibility: "hidden" }}
                        className={`relative w-full overflow-hidden rounded-3xl p-6 backdrop-blur-xl backdrop-saturate-150 ${
                          isLight
                            ? `border-[3px] border-[#111113] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),8px_8px_0_#111113] ${selectedCert.lightCard}`
                            : `border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_20px_50px_-12px_rgba(0,0,0,0.85)] ${selectedCert.darkCard}`
                        }`}
                      >
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/25" />
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-xs font-black uppercase tracking-[0.22em] opacity-85">
                            {selectedCert.issuer}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-black/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                              <RotateCw className="h-3 w-3" />
                              Flip
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedIndex(null);
                                setIsCardFlipped(false);
                              }}
                              aria-label="Close certification card"
                              className="rounded-full bg-black/20 p-1.5 transition-colors hover:bg-black/35"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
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
                      </div>

                      {/* Card Back */}
                      <div
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                        className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl p-6 backdrop-blur-2xl backdrop-saturate-150 ${
                          isLight
                            ? "border-[3px] border-[#111113] bg-[#111113]/88 text-[#F3E7CE] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),8px_8px_0_#B11E23]"
                            : "border border-white/30 bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_20px_50px_-12px_rgba(0,0,0,0.85)]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-black uppercase tracking-[0.22em] opacity-80">
                            CREDENTIAL #{String(selectedIndex + 1).padStart(2, "0")}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedIndex(null);
                              setIsCardFlipped(false);
                            }}
                            aria-label="Close certification card"
                            className="rounded-full bg-white/15 p-1.5 transition-colors hover:bg-white/25"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider opacity-70">
                            Key Focus Areas
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {selectedCert.skills.map((skill) => (
                              <span
                                key={skill}
                                className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                                  isLight
                                    ? "border border-[#F3E7CE]/40 bg-[#B11E23] text-[#F3E7CE]"
                                    : "border border-white/20 bg-white/10 text-white"
                                }`}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[10px] font-bold uppercase tracking-[0.2em] opacity-75">
                          <span>Chityala Sri Ram</span>
                          <span>Tap card to flip back</span>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tapered vertical wallet stack */}
              <div
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onWheel={handleWheel}
                className="flex flex-col items-center pt-2 select-none"
                style={{ perspective: 1000 }}
              >
                {dockedIndices.map((idx, pos) => {
                  const cert = certifications[idx];
                  const Icon = cert.icon;
                  const count = dockedIndices.length;
                  const widthScale = 0.78 + (pos / Math.max(1, count - 1)) * 0.22;
                  const isBottomCard = pos === count - 1;

                  return (
                    <motion.button
                      key={`dock-${idx}`}
                      layout
                      type="button"
                      onClick={() => openCard(idx)}
                      initial={{ rotateX: -22, opacity: 0.7 }}
                      animate={{ rotateX: 0, opacity: 1 }}
                      whileHover={{ y: -8, scale: 1.03, rotateX: 8 }}
                      transition={{ type: "spring", stiffness: 300, damping: 24 }}
                      style={{
                        width: `${Math.round(widthScale * 100)}%`,
                        zIndex: pos + 1,
                        marginTop: pos === 0 ? 0 : selectedCert ? -20 : -24,
                        transformStyle: "preserve-3d",
                      }}
                      className={`group relative flex cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-2xl px-5 text-left backdrop-blur-xl backdrop-saturate-150 ${
                        isBottomCard ? "py-5" : "pt-3.5 pb-7"
                      } ${
                        isLight
                          ? `border-2 border-[#111113] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_-4px_18px_rgba(0,0,0,0.22)] ${cert.lightCard}`
                          : `border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_-6px_22px_rgba(0,0,0,0.5)] ${cert.darkCard}`
                      }`}
                    >
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.06] to-white/20" />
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
