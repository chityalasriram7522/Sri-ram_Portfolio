import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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

function ProjectRow({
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
              <div className="grid gap-3 sm:grid-cols-3">
                <img
                  src={mainImage}
                  alt={project.title}
                  loading="lazy"
                  width={896}
                  height={640}
                  className={
                    isLight
                      ? "h-48 w-full rounded-md border-2 border-[#111113] object-cover shadow-[4px_4px_0_#111113] sm:col-span-2 sm:h-72"
                      : "h-48 w-full rounded-2xl object-cover sm:col-span-2 sm:h-72"
                  }
                />
                <div className="grid grid-rows-2 gap-3">
                  <img
                    src={topRightImage}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className={
                      isLight
                        ? "hidden h-full w-full rounded-md border-2 border-[#111113] object-cover shadow-[4px_4px_0_#111113] sm:block"
                        : "hidden h-full w-full rounded-2xl object-cover sm:block"
                    }
                    style={project.gallery ? undefined : { objectPosition: "right" }}
                  />
                  <img
                    src={bottomRightImage}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className={
                      isLight
                        ? "hidden h-full w-full rounded-md border-2 border-[#111113] object-cover shadow-[4px_4px_0_#111113] sm:block"
                        : "hidden h-full w-full rounded-2xl object-cover sm:block"
                    }
                    style={project.gallery ? undefined : { objectPosition: "left" }}
                  />
                </div>
              </div>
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

  return (
    <section
      id="projects"
      className={
        isLight
          ? "halftone-bg relative border-b-2 border-[#111113] bg-[#B11E23] px-4 py-28 text-[#F3E7CE]"
          : "relative px-4 py-28"
      }
    >
      {!isLight && (
        <div className="pointer-events-none absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-primary/15 blur-[150px]" />
      )}
      <div className="mx-auto max-w-6xl">
        {isLight && (
          <div className="mb-4 text-center">
            <span className="inline-block border-2 border-[#111113] bg-[#F3E7CE] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.25em] text-[#111113] shadow-[3px_3px_0_#111113]">
              03 / Featured Issues
            </span>
          </div>
        )}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className={`text-center font-black-display uppercase leading-[0.85] tracking-tight ${
            isLight ? "chrome-text-cream" : "chrome-text"
          }`}
          style={{ fontSize: "clamp(2.75rem, 12vw, 8rem)" }}
        >
          Projects
        </motion.h2>

        <div className={`mt-14 flex flex-col ${isLight ? "gap-5" : "gap-4"}`}>
          {projects.map((project, i) => (
            <ProjectRow key={project.title} project={project} index={i} isLight={isLight} />
          ))}
        </div>
      </div>
    </section>
  );
}
