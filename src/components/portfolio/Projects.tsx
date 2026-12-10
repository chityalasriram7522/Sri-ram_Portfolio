import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import project3 from "@/assets/project-3.jpg";
import studentos1 from "@/assets/studentos-1.jpg";
import studentos2 from "@/assets/studentos-2.jpg";
import studentos3 from "@/assets/studentos-3.jpg";
import movexa1 from "@/assets/movexa-1.jpg";
import movexa2 from "@/assets/movexa-2.jpg";
import movexa3 from "@/assets/movexa-3.jpg";
import hospital1 from "@/assets/hospital-1.png";
import hospital2 from "@/assets/hospital-2.jpg";
import hospital3 from "@/assets/hospital-3.jpg";
import gita1 from "@/assets/gita-1.jpg";
import gita2 from "@/assets/gita-2.jpg";
import gita3 from "@/assets/gita-3.jpg";
import { useTheme } from "./ThemeContext";

type Project = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
  gallery?: [string, string, string];
  link: string;
};

const projects: Project[] = [
  {
    title: "StudentOS AI",
    subtitle: "Multi-Agent AI Student Assistant",
    description:
      "A full-stack, multi-agent AI learning, coding, and career assistant powered by a LangGraph orchestrator across 6 specialized agents with persistent SQL memory and RAG vector search.",
    tags: ["LangGraph", "FastAPI", "Google Gemini", "React", "ChromaDB"],
    image: studentos1,
    gallery: [studentos1, studentos2, studentos3],
    link: "https://student-os-ai-ai-powered-student-as.vercel.app",
  },
  {
    title: "Movexa",
    subtitle: "Smart Multi-Partner Vehicle Booking Platform",
    description:
      "A full-stack multi-partner vehicle booking platform with live Socket.io GPS tracking, OSRM routing, Razorpay checkout, Video KYC onboarding, and AI-assisted ride chat.",
    tags: ["Next.js", "TypeScript", "Socket.io", "MongoDB", "Razorpay"],
    image: movexa1,
    gallery: [movexa1, movexa2, movexa3],
    link: "https://movexa-git-main-chityalasriram7522s-projects.vercel.app/",
  },
  {
    title: "Gita AI",
    subtitle: "Interactive AI Scripture & Voice PWA",
    description:
      "A multimedia Progressive Web App delivering the 18 chapters of the Bhagavad Gita in English and Telugu with 3D visuals, devotional audio, and a Gemini AI assistant with voice narration.",
    tags: ["PWA", "Google Gemini", "Node.js", "Voice Narration"],
    image: gita1,
    gallery: [gita1, gita2, gita3],
    link: "https://chityalasriram7522.github.io/Gita-AI/",
  },
  {
    title: "Claimly",
    subtitle: "AI Claim Denial Prevention Platform",
    description:
      "An AI-powered healthcare provider claim denial prevention and insurance policy management platform that audits health claims before submission using a 16-factor intelligence engine.",
    tags: ["React 19", "FastAPI", "Python", "Tailwind CSS"],
    image: project3,
    link: "https://chityalasriram7522.github.io/Claimly-Smart-claims.-Zero-denials./",
  },
  {
    title: "Hospital Management Assistant",
    subtitle: "AI Powered Healthcare Platform",
    description:
      "A voice-enabled assistant that streamlines hospital workflows using speech recognition and synthesis for hands-free interaction.",
    tags: ["React", "Web Speech API", "Speech Synthesis"],
    image: hospital1,
    gallery: [hospital1, hospital2, hospital3],
    link: "https://chityalasriram7522.github.io/Hospital-Management-Assistant-Using-React/",
  },
];

function ProjectGallery({ project, compact = false }: { project: Project; compact?: boolean }) {
  const [mainImage, topRightImage, bottomRightImage] = project.gallery ?? [
    project.image,
    project.image,
    project.image,
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="overflow-hidden rounded-md border-2 border-[#111113] shadow-[4px_4px_0_#111113] sm:col-span-2">
        <img
          src={mainImage}
          alt={project.title}
          loading="lazy"
          width={896}
          height={640}
          className={`w-full object-cover transition-transform duration-500 hover:scale-[1.03] ${
            compact ? "h-48 sm:h-64" : "h-56 sm:h-80"
          }`}
        />
      </div>
      <div className="grid grid-rows-2 gap-3">
        <div className="hidden overflow-hidden rounded-md border-2 border-[#111113] shadow-[4px_4px_0_#111113] sm:block">
          <img
            src={topRightImage}
            alt=""
            aria-hidden
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.05]"
            style={project.gallery ? undefined : { objectPosition: "right" }}
          />
        </div>
        <div className="hidden overflow-hidden rounded-md border-2 border-[#111113] shadow-[4px_4px_0_#111113] sm:block">
          <img
            src={bottomRightImage}
            alt=""
            aria-hidden
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.05]"
            style={project.gallery ? undefined : { objectPosition: "left" }}
          />
        </div>
      </div>
    </div>
  );
}

function TiltStage({ project, index }: { project: Project; index: number }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 180, damping: 24 });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-py * 5);
    rawY.set(px * 6);
  };

  const onMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div style={{ perspective: 1200 }} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="will-change-transform overflow-hidden rounded-lg border-[3px] border-[#111113] bg-[#F3E7CE] text-[#111113] shadow-[10px_10px_0_#111113]"
      >
        <div className="flex items-center justify-between border-b-2 border-[#111113] bg-[#111113] px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.22em] text-[#F3E7CE]">
          <span>SCENE 0{index + 1} / 0{projects.length}</span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#F3E7CE] bg-[#B11E23] px-3 py-1 text-[10px] font-black text-[#F3E7CE] transition-colors hover:bg-[#F3E7CE] hover:text-[#111113]"
          >
            Live Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="p-5 sm:p-6"
          >
            <ProjectGallery project={project} />

            <div className="mt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-black-display text-2xl uppercase tracking-wide text-[#111113]">
                  {project.title}
                </h3>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#133C68]">
                  {project.subtitle}
                </span>
              </div>
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#242124]">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-2 border-[#111113] bg-white px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#111113]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function LightProjectsShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="projects"
      className="halftone-bg relative border-b-2 border-[#111113] bg-[#B11E23] px-4 py-28 text-[#F3E7CE]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 text-center">
          <span className="inline-block border-2 border-[#111113] bg-[#F3E7CE] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.25em] text-[#111113] shadow-[3px_3px_0_#111113]">
            03 / Pinned Showcase
          </span>
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="chrome-text-cream text-center font-black-display uppercase leading-[0.85] tracking-tight"
          style={{ fontSize: "clamp(2.75rem, 11vw, 7.5rem)" }}
        >
          Projects
        </motion.h2>

        {/* Desktop: Sticky pinned stage on left + scroll-triggered scene cards on right */}
        <div className="mt-16 hidden items-start gap-10 lg:grid lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <TiltStage project={projects[activeIdx]} index={activeIdx} />
          </div>

          <div className="flex flex-col gap-10 pb-16 lg:col-span-5">
            {projects.map((project, i) => {
              const isActive = activeIdx === i;
              return (
                <motion.div
                  key={project.title}
                  onViewportEnter={() => setActiveIdx(i)}
                  viewport={{ amount: 0.65 }}
                  initial={{ opacity: 0, x: 24, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActiveIdx(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIdx(i);
                    }
                  }}
                  className={`cursor-pointer rounded-lg border-[3px] border-[#111113] p-6 transition-all ${
                    isActive
                      ? "-translate-x-1 -translate-y-1 bg-[#F3E7CE] text-[#111113] shadow-[9px_9px_0_#111113]"
                      : "bg-[#EAE2D0]/90 text-[#111113]/85 shadow-[5px_5px_0_#111113] hover:bg-[#F3E7CE]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-black-display text-3xl ${
                        isActive ? "text-[#B11E23]" : "text-[#111113]/35"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded border-2 border-[#111113] bg-[#133C68] px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#F3E7CE] transition-colors hover:bg-[#B11E23]"
                    >
                      Visit
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <h3 className="mt-3 font-black-display text-xl uppercase tracking-wide text-[#111113]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-[#133C68]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm font-medium leading-relaxed text-[#242124]">
                    {project.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet: Interactive expandable cards */}
        <div className="mt-12 flex flex-col gap-5 lg:hidden">
          {projects.map((project, i) => (
            <DarkProjectRow key={project.title} project={project} index={i} isLight />
          ))}
        </div>
      </div>
    </section>
  );
}

function DarkProjectRow({
  project,
  index,
  isLight,
}: {
  project: Project;
  index: number;
  isLight: boolean;
}) {
  const [open, setOpen] = useState(index === 0);
  const [mainImage, topRightImage, bottomRightImage] = project.gallery ?? [
    project.image,
    project.image,
    project.image,
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={
        isLight
          ? "overflow-hidden rounded-lg border-[3px] border-[#111113] bg-[#F3E7CE] text-[#111113] shadow-[8px_8px_0_#111113]"
          : "overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.02]"
      }
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className={`group flex w-full items-center gap-4 px-5 text-left sm:px-8 ${
          isLight ? "py-5" : "py-6"
        }`}
      >
        <span
          className={`font-black-display text-3xl transition-colors sm:text-5xl ${
            isLight
              ? open
                ? "text-[#B11E23]"
                : "text-[#111113]/25 group-hover:text-[#B11E23]"
              : "text-white/20 group-hover:text-foreground"
          }`}
        >
          0{index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <h3
            className={`truncate font-black-display text-base uppercase tracking-wide sm:text-2xl ${
              isLight ? "text-[#111113]" : ""
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`truncate text-xs sm:text-sm ${
              isLight ? "font-semibold text-[#133C68]" : "text-muted-foreground"
            }`}
          >
            {project.subtitle}
          </p>
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={
            isLight
              ? `inline-flex shrink-0 items-center gap-2 rounded-md border-2 border-[#111113] px-4 py-2 text-[10px] font-black uppercase tracking-widest shadow-[3px_3px_0_#111113] transition-all sm:text-xs ${
                  open
                    ? "bg-[#B11E23] text-[#F3E7CE]"
                    : "bg-white text-[#111113] group-hover:bg-[#133C68] group-hover:text-[#F3E7CE]"
                }`
              : `inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all sm:text-xs ${
                  open
                    ? "border-foreground bg-foreground/5 text-foreground"
                    : "border-white/25 text-muted-foreground group-hover:border-foreground group-hover:text-foreground"
                }`
          }
        >
          Live <span className="hidden sm:inline">Project</span>
          <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </a>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div
              className={
                isLight
                  ? "border-t-2 border-[#111113] bg-white/60 px-3 pt-4 pb-5 sm:px-6 sm:pb-6"
                  : "px-3 pb-3 sm:px-5 sm:pb-5"
              }
            >
              {isLight ? (
                <ProjectGallery project={project} compact />
              ) : (
                <div className="grid gap-3 sm:grid-cols-3">
                  <img
                    src={mainImage}
                    alt={project.title}
                    loading="lazy"
                    width={896}
                    height={640}
                    className="h-48 w-full rounded-2xl object-cover sm:col-span-2 sm:h-72"
                  />
                  <div className="grid grid-rows-2 gap-3">
                    <img
                      src={topRightImage}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      className="hidden h-full w-full rounded-2xl object-cover sm:block"
                      style={project.gallery ? undefined : { objectPosition: "right" }}
                    />
                    <img
                      src={bottomRightImage}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      className="hidden h-full w-full rounded-2xl object-cover sm:block"
                      style={project.gallery ? undefined : { objectPosition: "left" }}
                    />
                  </div>
                </div>
              )}
              <div className={isLight ? "px-1 pt-5" : "px-2 pt-5 sm:px-3"}>
                <p
                  className={
                    isLight
                      ? "max-w-2xl text-sm font-medium leading-relaxed text-[#242124]"
                      : "max-w-2xl text-sm leading-relaxed text-muted-foreground"
                  }
                >
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={
                        isLight
                          ? "border-2 border-[#111113] bg-[#F3E7CE] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#111113]"
                          : "rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground"
                      }
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Projects() {
  const { isLight } = useTheme();
  if (isLight) return <LightProjectsShowcase />;

  return (
    <section id="projects" className="relative px-4 py-28">
      <div className="pointer-events-none absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-primary/15 blur-[150px]" />
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center font-black-display uppercase leading-[0.85] tracking-tight chrome-text"
          style={{ fontSize: "clamp(2.75rem, 12vw, 8rem)" }}
        >
          Projects
        </motion.h2>

        <div className="mt-14 flex flex-col gap-4">
          {projects.map((project, i) => (
            <DarkProjectRow key={project.title} project={project} index={i} isLight={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
