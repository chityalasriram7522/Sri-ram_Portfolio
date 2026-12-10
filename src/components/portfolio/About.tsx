import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { ArrowRight } from "lucide-react";
import chrome from "@/assets/deco-chrome.png";
import heart from "@/assets/deco-heart.png";
import flower from "@/assets/deco-flower-purple.png";
import { useTheme } from "./ThemeContext";

type StoryChapter = {
  chapter: string;
  tag: string;
  heading: string;
  body: string;
  highlight?: string;
};

const storyChapters: StoryChapter[] = [
  {
    chapter: "01 // VISION",
    tag: "Builder Mindset",
    heading: "Turning Ideas Into Real-World Software",
    body: "Aspiring Software Engineer passionate about building technology that solves real-world problems. I enjoy turning ideas into practical applications, from AI-powered multi-agent systems and intelligent assistants to full-stack web platforms.",
  },
  {
    chapter: "02 // TOOLKIT",
    tag: "Core Stack & AI",
    heading: "Full Stack Meets Agentic AI",
    body: "Experienced in working with Java, Python, React.js, SQL, Generative AI, RAG, and AI Agents—combining clean user interfaces with deterministic backend orchestration.",
  },
  {
    chapter: "03 // MINDSET",
    tag: "Continuous Craft",
    heading: "Learning By Building",
    body: "I believe in learning by building, experimenting with emerging technologies, and continuously improving my problem-solving skills. Always curious about how technology can create smarter and more meaningful solutions.",
    highlight: "I don't just learn technology; I enjoy building with it!",
  },
];

function ScrollStoryCard({
  item,
  index,
  isActive,
  isLight,
}: {
  item: StoryChapter;
  index: number;
  isActive: boolean;
  isLight: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 90%", "center 55%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.28, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const lineScaleX = useTransform(scrollYProgress, [0.15, 1], [0, 1]);

  return (
    <motion.article
      ref={cardRef}
      style={{ opacity, scale, y }}
      className={`will-change-transform relative overflow-hidden p-7 transition-shadow duration-300 sm:p-9 ${
        isLight
          ? `rounded-lg border-[3px] border-[#111113] bg-white/90 text-[#111113] ${
              isActive ? "shadow-[9px_9px_0_#B11E23]" : "shadow-[6px_6px_0_#111113]"
            }`
          : `glass rounded-3xl border ${
              isActive
                ? "border-primary/50 bg-white/[0.06] shadow-[0_0_40px_-12px_var(--glow-primary)]"
                : "border-white/10 bg-white/[0.03]"
            }`
      }`}
    >
      {/* Scroll-driven top progress rule per chapter */}
      <motion.div
        style={{ scaleX: lineScaleX, transformOrigin: "0% 50%" }}
        className={`absolute inset-x-0 top-0 h-1 ${
          isLight ? "bg-[#B11E23]" : "bg-gradient-to-r from-primary via-purple-400 to-secondary"
        }`}
      />

      <div className="flex items-center justify-between gap-3">
        <span
          className={
            isLight
              ? "inline-block border-2 border-[#111113] bg-[#EAE2D0] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#B11E23]"
              : "inline-block rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary"
          }
        >
          {item.chapter}
        </span>
        <span
          className={`font-black-display text-2xl ${
            isLight ? "text-[#111113]/25" : "text-white/15"
          }`}
        >
          0{index + 1}
        </span>
      </div>

      <h3
        className={`mt-4 font-black-display text-xl uppercase tracking-wide sm:text-2xl ${
          isLight ? "text-[#111113]" : "text-white"
        }`}
      >
        {item.heading}
      </h3>
      <p
        className={`mt-3 text-base font-medium leading-relaxed ${
          isLight ? "text-[#242124]" : "text-foreground/80"
        }`}
      >
        {item.body}
      </p>
      {item.highlight && (
        <p
          className={`mt-5 border-l-4 pl-4 text-base font-black ${
            isLight
              ? "border-[#B11E23] text-[#B11E23]"
              : "border-primary text-gradient"
          }`}
        >
          {item.highlight}
        </p>
      )}
    </motion.article>
  );
}

export function About() {
  const { isLight } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 75%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      storyChapters.length - 1,
      Math.max(0, Math.floor(latest * storyChapters.length)),
    );
    setActiveChapter(idx);
  });

  const storyScaleX = useTransform(scrollYProgress, [0, 1], [0.05, 1]);
  const decoChromeY = useTransform(scrollYProgress, [0, 1], [-30, 55]);
  const decoHeartY = useTransform(scrollYProgress, [0, 1], [45, -60]);
  const decoFlowerY = useTransform(scrollYProgress, [0, 1], [-20, 48]);

  if (isLight) {
    return (
      <section
        id="about"
        className="halftone-bg relative overflow-hidden border-b-2 border-[#111113] bg-[#F5EFE2] px-4 py-24 text-[#111113]"
      >
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-block border-2 border-[#111113] bg-[#133C68] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.25em] text-[#F3E7CE] shadow-[3px_3px_0_#111113]">
            01 / About
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="chrome-text-dark mt-4 font-black-display uppercase leading-[0.85] tracking-tight"
            style={{ fontSize: "clamp(2.75rem, 11vw, 7rem)" }}
          >
            About Me
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-10 max-w-3xl rounded-lg border-[3px] border-[#111113] bg-white/85 p-7 text-left shadow-[8px_8px_0_#111113] sm:p-10"
          >
            <p className="text-base font-medium leading-relaxed text-[#242124] sm:text-lg">
              Aspiring Software Engineer passionate about building technology that solves real-world problems. I enjoy turning ideas into practical applications, from AI-powered multi-agent systems and intelligent assistants to full-stack web platforms. Experienced in working with Java, Python, React.js, SQL, Generative AI, RAG, and AI Agents. I believe in learning by building, experimenting with emerging technologies, and continuously improving my problem-solving skills. Always curious about how technology can create smarter and more meaningful solutions.
              <br />
              <br />
              <span className="inline-block border-l-4 border-[#B11E23] pl-3 font-black text-[#B11E23]">
                I don&apos;t just learn technology; I enjoy building with it!
              </span>
            </p>
          </motion.div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 inline-flex items-center gap-2 rounded-md border-2 border-[#111113] bg-[#B11E23] px-8 py-4 text-xs font-black uppercase tracking-widest text-[#F3E7CE] shadow-[5px_5px_0_#111113] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#133C68] hover:shadow-[7px_7px_0_#111113]"
          >
            Contact Me
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative px-4 py-28"
    >
      {/* Multi-speed scroll-parallax 3D decorations in Dark Mode */}
      {!isLight && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.img
            src={chrome}
            alt=""
            aria-hidden
            loading="lazy"
            width={512}
            height={512}
            style={{ y: decoChromeY }}
            className="will-change-transform absolute left-2 top-10 h-28 w-28 select-none opacity-80 sm:left-10 sm:h-32 sm:w-32"
          />
          <motion.img
            src={heart}
            alt=""
            aria-hidden
            loading="lazy"
            width={512}
            height={512}
            style={{ y: decoHeartY }}
            className="will-change-transform absolute bottom-16 left-3 h-16 w-16 select-none opacity-80 sm:left-16 sm:h-24 sm:w-24"
          />
          <motion.img
            src={flower}
            alt=""
            aria-hidden
            loading="lazy"
            width={512}
            height={512}
            style={{ y: decoFlowerY }}
            className="will-change-transform absolute right-2 top-1/3 h-20 w-20 select-none opacity-80 sm:right-12 sm:h-32 sm:w-32"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-12">
        {/* Sticky left editorial header & live chapter tracker */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          {isLight ? (
            <span className="inline-block border-2 border-[#111113] bg-[#133C68] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.25em] text-[#F3E7CE] shadow-[3px_3px_0_#111113]">
              01 / About Story
            </span>
          ) : (
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              01 / About
            </span>
          )}

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className={`mt-4 font-black-display uppercase leading-[0.88] tracking-tight ${
              isLight ? "chrome-text-dark" : "chrome-text"
            }`}
            style={{ fontSize: "clamp(2.5rem, 6.5vw, 5rem)" }}
          >
            About
            <br />
            Me
          </motion.h2>

          {/* Interactive chapter index synced to scroll */}
          <div className="mt-6 flex flex-col gap-2">
            {storyChapters.map((ch, idx) => {
              const isCurrent = activeChapter === idx;
              return (
                <div
                  key={ch.chapter}
                  className={`flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-all ${
                    isCurrent
                      ? isLight
                        ? "text-[#B11E23]"
                        : "text-white"
                      : isLight
                        ? "text-[#111113]/45"
                        : "text-muted-foreground/50"
                  }`}
                >
                  <span
                    className={`h-1.5 transition-all ${
                      isCurrent
                        ? isLight
                          ? "w-6 bg-[#B11E23]"
                          : "w-6 rounded-full bg-primary"
                        : isLight
                          ? "w-2 bg-[#111113]/30"
                          : "w-2 rounded-full bg-white/20"
                    }`}
                  />
                  <span>0{idx + 1} · {ch.tag}</span>
                </div>
              );
            })}
          </div>

          {/* Scroll-driven overall story progress bar */}
          <div className="mt-6 max-w-xs">
            <div
              className={`h-2 w-full overflow-hidden ${
                isLight
                  ? "rounded-sm border-2 border-[#111113] bg-[#EAE2D0]"
                  : "rounded-full bg-white/10"
              }`}
            >
              <motion.div
                style={{ scaleX: storyScaleX, transformOrigin: "0% 50%" }}
                className={`h-full ${
                  isLight ? "bg-[#B11E23]" : "gradient-pill"
                }`}
              />
            </div>
          </div>

          <a
            href="#contact"
            className={
              isLight
                ? "mt-8 inline-flex items-center gap-2 rounded-md border-2 border-[#111113] bg-[#B11E23] px-7 py-3.5 text-xs font-black uppercase tracking-widest text-[#F3E7CE] shadow-[5px_5px_0_#111113] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#133C68] hover:shadow-[7px_7px_0_#111113]"
                : "gradient-pill mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-xs font-bold uppercase tracking-widest text-primary-foreground"
            }
          >
            Contact Me
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Right: Scroll-illuminated story chapters */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          {storyChapters.map((item, idx) => (
            <ScrollStoryCard
              key={item.chapter}
              item={item}
              index={idx}
              isActive={activeChapter === idx}
              isLight={isLight}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
