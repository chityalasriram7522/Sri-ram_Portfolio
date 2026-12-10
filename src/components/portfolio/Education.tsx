import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "motion/react";
import {
  GraduationCap,
  Code2,
  BarChart3,
  Cloud,
  Bot,
  Sparkles,
  Layers,
  Cpu,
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
  icon: LucideIcon;
  darkGradient: string;
  lightBg: string;
  lightText: string;
};

const certifications: Certification[] = [
  {
    issuer: "DSA",
    title: "Java Deep Dive",
    icon: Code2,
    darkGradient: "from-[#d8b4b8] via-[#b8868f] to-[#6b3c49]",
    lightBg: "bg-[#F3E7CE]",
    lightText: "text-[#111113]",
  },
  {
    issuer: "Cloud",
    title: "Python for AWS",
    icon: Cloud,
    darkGradient: "from-[#e62429] via-[#b91c1f] to-[#650b12]",
    lightBg: "bg-[#B11E23]",
    lightText: "text-[#F5EFE2]",
  },
  {
    issuer: "Agentic AI",
    title: "Oracle Agentic AI",
    icon: Bot,
    darkGradient: "from-[#1677ff] via-[#134ec4] to-[#0a225c]",
    lightBg: "bg-[#133C68]",
    lightText: "text-[#F5EFE2]",
  },
  {
    issuer: "Deloitte",
    title: "Data Analytics",
    icon: BarChart3,
    darkGradient: "from-[#8b5cf6] via-[#5b3cc4] to-[#271763]",
    lightBg: "bg-[#F5EFE2]",
    lightText: "text-[#111113]",
  },
  {
    issuer: "TechAugusta",
    title: "Python Certification",
    icon: Code2,
    darkGradient: "from-[#f97316] via-[#d9480f] to-[#691c07]",
    lightBg: "bg-[#111113]",
    lightText: "text-[#F3E7CE]",
  },
  {
    issuer: "Infosys Springboard",
    title: "Prompt Engineering",
    icon: Sparkles,
    darkGradient: "from-[#ec4899] via-[#be185d] to-[#5b0b2d]",
    lightBg: "bg-[#F3E7CE]",
    lightText: "text-[#111113]",
  },
  {
    issuer: "Infosys Springboard",
    title: "Full Stack Development",
    icon: Layers,
    darkGradient: "from-[#06b6d4] via-[#0e7490] to-[#083344]",
    lightBg: "bg-[#B11E23]",
    lightText: "text-[#F5EFE2]",
  },
  {
    issuer: "NVIDIA",
    title: "AI For All: From Basics to GenAI Practice",
    icon: Cpu,
    darkGradient: "from-[#22c55e] via-[#15803d] to-[#052e16]",
    lightBg: "bg-[#133C68]",
    lightText: "text-[#F5EFE2]",
  },
];

function getCircularOffset(index: number, active: number, total: number) {
  let diff = (index - active + total) % total;
  if (diff > total / 2) diff -= total;
  return diff;
}

function getCardPose(diff: number) {
  if (diff === 0) {
    return { y: 0, scale: 1, rotateX: 0, opacity: 1, zIndex: 30 };
  }
  if (diff === -1) {
    return { y: -56, scale: 0.92, rotateX: 16, opacity: 0.88, zIndex: 20 };
  }
  if (diff === -2) {
    return { y: -98, scale: 0.84, rotateX: 28, opacity: 0.56, zIndex: 10 };
  }
  if (diff === 1) {
    return { y: 60, scale: 0.91, rotateX: -20, opacity: 0.84, zIndex: 20 };
  }
  if (diff === 2) {
    return { y: 102, scale: 0.82, rotateX: -32, opacity: 0.48, zIndex: 10 };
  }
  return {
    y: diff > 0 ? 128 : -128,
    scale: 0.72,
    rotateX: diff > 0 ? -42 : 42,
    opacity: 0,
    zIndex: 0,
  };
}

export function Education() {
  const { isLight } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [manualOffset, setManualOffset] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 30%", "end 85%"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      const next = Math.min(
        certifications.length - 1,
        Math.max(0, Math.floor(latest * certifications.length)),
      );
      setScrollIndex(next);
    });
  }, []);

  const total = certifications.length;
  const active = ((scrollIndex + manualOffset) % total + total) % total;

  const stepBy = (delta: number) => setManualOffset((prev) => prev + delta);

  return (
    <section
      ref={sectionRef}
      id="education"
      className={`relative px-4 py-24 lg:min-h-[185vh] ${
        isLight
          ? "halftone-bg border-b-2 border-[#111113] bg-[#F3E7CE] text-[#111113]"
          : ""
      }`}
    >
      <div className="mx-auto max-w-6xl lg:sticky lg:top-24">
        <SectionTitle index="04 / Education" outline="Education" highlight="& Certs" />

        <div className="mt-10 grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Education Timeline */}
          <div className="lg:col-span-4">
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

          {/* Right: 3D Cylindrical Revolut-Style Scrolling Certifications Deck */}
          <div className="lg:col-span-8 lg:pl-6">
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
                    isLight ? "font-bold text-[#111113]/70" : "text-muted-foreground"
                  }`}
                >
                  Scroll, drag, or click cards ({String(active + 1).padStart(2, "0")} / 0{total})
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepBy(-1)}
                  aria-label="Previous certification"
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
                  onClick={() => stepBy(1)}
                  aria-label="Next certification"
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

            {/* 3D Rolodex Stage */}
            <div
              className="relative flex h-[390px] w-full select-none items-center justify-center overflow-visible sm:h-[420px]"
              style={{ perspective: 1100 }}
            >
              {certifications.map((cert, i) => {
                const Icon = cert.icon;
                const diff = getCircularOffset(i, active, total);
                const pose = getCardPose(diff);
                const isFront = diff === 0;
                const isVisible = Math.abs(diff) <= 2;

                return (
                  <motion.div
                    key={`${cert.issuer}-${cert.title}`}
                    drag={isFront ? "y" : false}
                    dragConstraints={{ top: 0, bottom: 0 }}
                    dragElastic={0.22}
                    onDragEnd={(_, info) => {
                      if (info.offset.y < -30 || info.velocity.y < -260) {
                        stepBy(1);
                      } else if (info.offset.y > 30 || info.velocity.y > 260) {
                        stepBy(-1);
                      }
                    }}
                    onClick={() => {
                      if (!isFront) stepBy(diff);
                    }}
                    initial={false}
                    animate={{
                      y: pose.y,
                      scale: pose.scale,
                      rotateX: pose.rotateX,
                      opacity: pose.opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 26,
                      mass: 0.9,
                    }}
                    style={{
                      zIndex: pose.zIndex,
                      transformStyle: "preserve-3d",
                      pointerEvents: isVisible ? "auto" : "none",
                    }}
                    className={`will-change-transform absolute w-full max-w-md ${
                      isFront ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
                    }`}
                  >
                    <div
                      className={
                        isLight
                          ? `relative overflow-hidden rounded-xl border-[3px] border-[#111113] p-6 shadow-[8px_8px_0_#111113] sm:p-7 ${cert.lightBg} ${cert.lightText}`
                          : `relative overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br ${cert.darkGradient} p-6 text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] sm:p-7`
                      }
                    >
                      {/* Glossy highlight sheen */}
                      {!isLight && (
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/25" />
                      )}

                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <span
                          className={`text-[11px] font-black uppercase tracking-[0.24em] ${
                            isLight ? "opacity-85" : "text-white/85"
                          }`}
                        >
                          {cert.issuer}
                        </span>
                        <span
                          className={`rounded-md px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest ${
                            isLight
                              ? "border-2 border-[#111113] bg-[#F5EFE2] text-[#111113]"
                              : "border border-white/25 bg-black/25 text-white/90 backdrop-blur-sm"
                          }`}
                        >
                          0{i + 1} / 0{total}
                        </span>
                      </div>

                      <div className="relative z-10 mt-6 flex items-center gap-4">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                            isLight
                              ? "border-2 border-[#111113] bg-[#F5EFE2] text-[#111113]"
                              : "border border-white/30 bg-white/15 text-white backdrop-blur-md"
                          }`}
                        >
                          <Icon className="h-7 w-7" />
                        </div>
                        <h3 className="font-black-display text-lg uppercase leading-snug tracking-wide sm:text-xl">
                          {cert.title}
                        </h3>
                      </div>

                      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-current/15 pt-3 text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">
                        <span>Verified Credential</span>
                        <span>Chityala Sri Ram</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick jump pills for all 8 certifications */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {certifications.map((cert, i) => {
                const isCurrent = i === active;
                return (
                  <button
                    key={`${cert.issuer}-${cert.title}-pill`}
                    type="button"
                    onClick={() => stepBy(getCircularOffset(i, active, total))}
                    className={
                      isLight
                        ? `rounded border-2 border-[#111113] px-2.5 py-1 text-[10px] font-black uppercase tracking-wider transition-all ${
                            isCurrent
                              ? "bg-[#B11E23] text-[#F5EFE2] shadow-[2px_2px_0_#111113]"
                              : "bg-[#F5EFE2] text-[#111113] hover:bg-[#133C68] hover:text-[#F5EFE2]"
                          }`
                        : `rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition-all ${
                            isCurrent
                              ? "border-primary bg-primary/25 text-white"
                              : "border-white/15 bg-white/5 text-muted-foreground hover:border-white/30 hover:text-white"
                          }`
                    }
                  >
                    {cert.issuer}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
