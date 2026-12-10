import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaFigma,
  FaJava,
  FaAws,
} from "react-icons/fa";
import { SiJavascript, SiMysql, SiExpress } from "react-icons/si";
import { TbApi, TbDeviceMobile } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import type { IconType } from "react-icons";
import { SectionTitle } from "./SectionTitle";
import { useTheme } from "./ThemeContext";

type Skill = {
  name: string;
  category: string;
  summary: string;
  icon: IconType;
  tilt: number;
};

const skills: Skill[] = [
  {
    name: "Java",
    category: "Core Language",
    summary: "DSA, object-oriented design & algorithmic problem solving.",
    icon: FaJava,
    tilt: -2.2,
  },
  {
    name: "Python",
    category: "AI & Backend",
    summary: "FastAPI services, LangGraph agents, ChromaDB RAG & AWS automation.",
    icon: FaPython,
    tilt: 1.6,
  },
  {
    name: "React.js",
    category: "Frontend",
    summary: "Interactive SPAs in StudentOS AI, Claimly, Hospital Assistant & Portfolio.",
    icon: FaReact,
    tilt: -1.4,
  },
  {
    name: "JavaScript",
    category: "Language",
    summary: "Modern ES6+, async workflows & browser APIs across web apps.",
    icon: SiJavascript,
    tilt: 2.0,
  },
  {
    name: "Node.js",
    category: "Backend",
    summary: "Real-time Socket.io servers, REST backends & event-driven services.",
    icon: FaNodeJs,
    tilt: -1.8,
  },
  {
    name: "Express.js",
    category: "Backend Framework",
    summary: "REST routing, custom middleware & real-time API orchestration.",
    icon: SiExpress,
    tilt: 1.5,
  },
  {
    name: "AWS",
    category: "Cloud Infra",
    summary: "Cloud automation, serverless scripting & scalable app deployment.",
    icon: FaAws,
    tilt: -2.0,
  },
  {
    name: "SQL",
    category: "Database",
    summary: "Relational schema design, analytics queries & persistent agent memory.",
    icon: SiMysql,
    tilt: 1.8,
  },
  {
    name: "REST APIs",
    category: "Architecture",
    summary: "Clean typed endpoints, auth flows & third-party service integrations.",
    icon: TbApi,
    tilt: -1.5,
  },
  {
    name: "HTML5",
    category: "Markup",
    summary: "Semantic, accessible structure & SEO-ready document layouts.",
    icon: FaHtml5,
    tilt: 1.9,
  },
  {
    name: "CSS3",
    category: "Styling",
    summary: "Tailwind CSS, custom animations, responsive grids & glassmorphism.",
    icon: FaCss3Alt,
    tilt: -1.7,
  },
  {
    name: "Responsive Design",
    category: "UI / UX",
    summary: "Mobile-first layouts that adapt cleanly across phone, tablet & desktop.",
    icon: TbDeviceMobile,
    tilt: 1.4,
  },
  {
    name: "Git",
    category: "Version Control",
    summary: "Clean branching, rebasing, commit history & collaborative workflows.",
    icon: FaGitAlt,
    tilt: -2.1,
  },
  {
    name: "GitHub",
    category: "Platform",
    summary: "Repository management, GitHub Pages CI/CD & open-source hosting.",
    icon: FaGithub,
    tilt: 1.6,
  },
  {
    name: "Figma",
    category: "Design",
    summary: "Wireframing, component systems & visual prototyping before coding.",
    icon: FaFigma,
    tilt: -1.3,
  },
  {
    name: "VS Code",
    category: "Tooling",
    summary: "Daily IDE workflow with TypeScript, ESLint, Prettier & Git tooling.",
    icon: VscVscode,
    tilt: 1.7,
  },
];

function HangingSkillCard({
  skill,
  index,
  isLight,
}: {
  skill: Skill;
  index: number;
  isLight: boolean;
}) {
  const Icon = skill.icon;
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);

  const code = `SKILL // ${String(index + 1).padStart(2, "0")}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.3) }}
      className="relative flex w-[235px] shrink-0 snap-center flex-col items-center pt-5 sm:w-[250px]"
    >
      {/* Top clip / pin gripping the hanging web-line */}
      <div
        className={`relative z-20 -mb-2.5 flex h-6 w-5 items-center justify-center rounded-sm border-2 ${
          isLight
            ? "border-[#111113] bg-[#B11E23] shadow-[2px_2px_0_#111113]"
            : "border-white/30 bg-white/15 backdrop-blur-md"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${isLight ? "bg-[#F5EFE2]" : "bg-white/80"}`}
        />
      </div>

      {/* Swinging 3D card wrapper */}
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setFlipped((f) => !f)}
        animate={{
          rotateZ: hovered ? 0 : skill.tilt,
          y: hovered ? -6 : 0,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{ perspective: 1100, transformOrigin: "50% 0%" }}
        className="w-full cursor-pointer select-none"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-[300px] w-full"
        >
          {/* FRONT FACE */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl p-5 ${
              isLight
                ? "border-[2.5px] border-[#111113] bg-[#F5EFE2] text-[#111113] shadow-[6px_6px_0_#111113]"
                : "glass border border-white/15 bg-white/[0.04] text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]"
            }`}
          >
            {/* Subtle holographic shimmer sweep on hover */}
            <motion.div
              animate={{ x: hovered ? ["-120%", "140%"] : "-120%" }}
              transition={{ duration: 0.85, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />

            <div className="relative z-10 flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em]">
              <span className={isLight ? "text-[#133C68]" : "text-muted-foreground"}>{code}</span>
              <span
                className={`rounded px-2 py-0.5 ${
                  isLight
                    ? "border border-[#111113] bg-[#EAE2D0] text-[#B11E23]"
                    : "bg-white/10 text-primary"
                }`}
              >
                {skill.category}
              </span>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-2xl text-4xl transition-transform duration-300 ${
                  hovered ? "scale-110" : ""
                } ${
                  isLight
                    ? "border-2 border-[#111113] bg-[#B11E23] text-[#F5EFE2] shadow-[4px_4px_0_#111113]"
                    : "border border-white/20 bg-gradient-to-br from-primary/25 to-secondary/25 text-white shadow-[0_0_30px_-8px_var(--glow-primary)]"
                }`}
              >
                <Icon />
              </div>
              <h3 className="mt-5 font-display text-xl font-black tracking-tight">
                {skill.name}
              </h3>
            </div>

            <div
              className={`relative z-10 flex items-center justify-between border-t pt-3 text-[10px] font-bold uppercase tracking-[0.18em] ${
                isLight
                  ? "border-[#111113]/20 text-[#111113]/75"
                  : "border-white/10 text-muted-foreground"
              }`}
            >
              <span>Tap to inspect</span>
              <RotateCw className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* BACK FACE (Holographic Iridescent Foil) */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className={`absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl p-5 ${
              isLight
                ? "border-[2.5px] border-[#111113] bg-gradient-to-br from-[#F3E7CE] via-[#e7d4f5] to-[#cde4f5] text-[#111113] shadow-[6px_6px_0_#B11E23]"
                : "border border-white/30 bg-gradient-to-br from-[#e62429]/30 via-[#8b5cf6]/30 to-[#1677ff]/35 text-white backdrop-blur-2xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]"
            }`}
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/15 to-white/30" />

            <div className="relative z-10 flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em]">
              <span>{code}</span>
              <Icon className="h-5 w-5" />
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-lg font-black uppercase tracking-wide">
                {skill.name}
              </h3>
              <p
                className={`mt-2 text-xs font-medium leading-relaxed ${
                  isLight ? "text-[#242124]" : "text-white/90"
                }`}
              >
                {skill.summary}
              </p>
            </div>

            <div
              className={`relative z-10 flex items-center justify-between border-t pt-3 text-[10px] font-bold uppercase tracking-[0.18em] ${
                isLight ? "border-[#111113]/20" : "border-white/20"
              }`}
            >
              <span>{skill.category}</span>
              <span>Flip back ↻</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Skills() {
  const { isLight } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(0);

  useEffect(() => {
    const updateShift = () => {
      if (!viewportRef.current || !desktopTrackRef.current) return;
      const overflow = desktopTrackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxShift(Math.max(0, overflow));
    };

    updateShift();
    const observer = new ResizeObserver(updateShift);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (desktopTrackRef.current) observer.observe(desktopTrackRef.current);
    window.addEventListener("resize", updateShift);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateShift);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);
  const smoothX = useSpring(rawX, { stiffness: 160, damping: 26, mass: 0.35 });

  const scrollTrack = (dir: -1 | 1) => {
    if (window.innerWidth < 768) {
      mobileTrackRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
      return;
    }
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    const step = scrollable / 4;
    const targetY = Math.min(
      sectionTop + scrollable,
      Math.max(sectionTop, window.scrollY + dir * step),
    );
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={`relative md:h-[280vh] ${
        isLight
          ? "halftone-cream border-b-2 border-[#111113] bg-[#111113] text-[#F3E7CE]"
          : ""
      }`}
    >
      <div className="px-4 py-24 md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden md:pt-20 md:pb-8">
        {!isLight && (
          <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-secondary/15 blur-[160px]" />
        )}

        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle index="02 / Skills" outline="Skills" highlight="& Tools" dark={isLight} />

            <div className="flex items-center gap-3">
              <span
                className={`hidden text-[11px] font-bold uppercase tracking-[0.2em] sm:inline ${
                  isLight ? "text-[#F3E7CE]/75" : "text-muted-foreground"
                }`}
              >
                Scroll to glide · Click card to flip
              </span>
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll skills left"
                className={
                  isLight
                    ? "rounded-md border-2 border-[#F3E7CE] bg-[#B11E23] p-2.5 text-[#F3E7CE] shadow-[3px_3px_0_#133C68] transition-colors hover:bg-[#F3E7CE] hover:text-[#111113]"
                    : "glass rounded-full p-2.5 text-foreground transition-colors hover:bg-white/10"
                }
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll skills right"
                className={
                  isLight
                    ? "rounded-md border-2 border-[#F3E7CE] bg-[#B11E23] p-2.5 text-[#F3E7CE] shadow-[3px_3px_0_#133C68] transition-colors hover:bg-[#F3E7CE] hover:text-[#111113]"
                    : "glass rounded-full p-2.5 text-foreground transition-colors hover:bg-white/10"
                }
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Desktop: Vertical-scroll-driven horizontal clothesline up to the last skill */}
          <div ref={viewportRef} className="relative mt-10 hidden overflow-hidden pb-6 md:block">
            <motion.div
              ref={desktopTrackRef}
              style={{ x: smoothX }}
              className="will-change-transform relative inline-flex gap-6 pr-8 pt-1"
            >
              <svg
                viewBox="0 0 1200 40"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 top-1 z-10 h-10 w-full"
                aria-hidden="true"
              >
                <path
                  d="M0,12 Q300,32 600,14 T1200,14"
                  fill="none"
                  stroke={isLight ? "rgba(243,231,206,0.55)" : "rgba(255,255,255,0.28)"}
                  strokeWidth="2"
                />
              </svg>

              {skills.map((skill, i) => (
                <HangingSkillCard
                  key={skill.name}
                  skill={skill}
                  index={i}
                  isLight={isLight}
                />
              ))}
            </motion.div>
          </div>

          {/* Mobile: Horizontal swipe track */}
          <div className="relative mt-10 md:hidden">
            <svg
              viewBox="0 0 1200 40"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 top-1 z-10 h-10 w-full"
              aria-hidden="true"
            >
              <path
                d="M0,12 Q300,32 600,14 T1200,14"
                fill="none"
                stroke={isLight ? "rgba(243,231,206,0.55)" : "rgba(255,255,255,0.28)"}
                strokeWidth="2"
              />
            </svg>

            <div
              ref={mobileTrackRef}
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-8 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {skills.map((skill, i) => (
                <HangingSkillCard
                  key={skill.name}
                  skill={skill}
                  index={i}
                  isLight={isLight}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
