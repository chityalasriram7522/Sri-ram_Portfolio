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

function ProjectRow({ project, index }: { project: Project; index: number }) {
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
      className="glass glow-border overflow-hidden rounded-[28px]"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="group flex w-full items-center gap-4 px-5 py-6 text-left sm:px-8"
      >
        <span
          className={`font-black-display text-3xl transition-colors sm:text-5xl ${
            open ? "text-gradient" : "text-white/20 group-hover:text-white"
          }`}
        >
          0{index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-black-display text-base uppercase tracking-wide text-white sm:text-2xl">
            {project.title}
          </h3>
          <p className="truncate text-xs text-[#A1A1AA] sm:text-sm">{project.subtitle}</p>
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all sm:text-xs ${
            open
              ? "border-[#E62429]/60 bg-gradient-to-r from-[#E62429]/20 to-[#1677FF]/20 text-white"
              : "border-white/20 text-[#A1A1AA] group-hover:border-[#1677FF]/60 group-hover:text-white"
          } inline-flex`}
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
            <div className="px-3 pb-3 sm:px-5 sm:pb-5">
              {/* gallery */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="overflow-hidden rounded-2xl border border-white/10 sm:col-span-2">
                  <img
                    src={mainImage}
                    alt={project.title}
                    loading="lazy"
                    width={896}
                    height={640}
                    className="h-48 w-full object-cover transition-transform duration-500 hover:scale-[1.03] sm:h-72"
                  />
                </div>
                <div className="grid grid-rows-2 gap-3">
                  <div className="hidden overflow-hidden rounded-2xl border border-white/10 sm:block">
                    <img
                      src={topRightImage}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                      style={project.gallery ? undefined : { objectPosition: "right" }}
                    />
                  </div>
                  <div className="hidden overflow-hidden rounded-2xl border border-white/10 sm:block">
                    <img
                      src={bottomRightImage}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                      style={project.gallery ? undefined : { objectPosition: "left" }}
                    />
                  </div>
                </div>
              </div>
              <div className="px-2 pt-5 sm:px-3">
                <p className="max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/85"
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
  return (
    <section id="projects" className="relative px-4 py-28">
      <div className="pointer-events-none absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-[#E62429]/12 blur-[160px]" />
      <div className="pointer-events-none absolute left-0 bottom-1/4 h-[380px] w-[380px] rounded-full bg-[#1677FF]/12 blur-[160px]" />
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
            <ProjectRow key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
