import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import chrome from "@/assets/deco-chrome.png";
import heart from "@/assets/deco-heart.png";
import flower from "@/assets/deco-flower-purple.png";
import { useTheme } from "./ThemeContext";

type KineticScene = {
  id: string;
  lead: string;
  accent: string;
  sub: string;
  chips?: string[];
};

const kineticScenes: KineticScene[] = [
  {
    id: "intro",
    lead: "Aspiring",
    accent: "Software Engineer",
    sub: "Passionate about building technology that solves real-world problems.",
  },
  {
    id: "apps",
    lead: "Turning Ideas",
    accent: "Into Applications",
    sub: "From AI-powered multi-agent systems and intelligent assistants to full-stack web platforms.",
  },
  {
    id: "stack",
    lead: "Full Stack",
    accent: "& Agentic AI",
    sub: "Experienced in building scalable software with modern engineering & AI tools.",
    chips: ["Java", "Python", "React.js", "SQL", "Generative AI", "RAG", "AI Agents"],
  },
  {
    id: "craft",
    lead: "Learning By",
    accent: "Building",
    sub: "Experimenting with emerging technologies, improving problem-solving skills, and creating smarter solutions.",
  },
  {
    id: "finale",
    lead: "Build",
    accent: "With Passion",
    sub: "I don't just learn technology; I enjoy building with it!",
  },
];

export function About() {
  const { isLight } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [sceneIndex, setSceneIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(
      kineticScenes.length - 1,
      Math.max(0, Math.floor(latest * kineticScenes.length)),
    );
    setSceneIndex(next);
  });

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);
  const decoChromeY = useTransform(scrollYProgress, [0, 1], [-30, 60]);
  const decoHeartY = useTransform(scrollYProgress, [0, 1], [50, -65]);
  const decoFlowerY = useTransform(scrollYProgress, [0, 1], [-25, 50]);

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

  const scene = kineticScenes[sceneIndex];

  const jumpToScene = (idx: number) => {
    setSceneIndex(idx);
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    const targetY = top + (idx / Math.max(1, kineticScenes.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="about" className="relative md:h-[270vh]">
      <div className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 py-24 md:sticky md:top-0 md:h-screen">
        {/* Multi-speed scroll-parallax 3D decorations */}
        <motion.img
          src={chrome}
          alt=""
          aria-hidden
          loading="lazy"
          width={512}
          height={512}
          style={{ y: decoChromeY }}
          className="will-change-transform pointer-events-none absolute left-2 top-12 h-24 w-24 select-none opacity-60 sm:left-12 sm:h-28 sm:w-28"
        />
        <motion.img
          src={heart}
          alt=""
          aria-hidden
          loading="lazy"
          width={512}
          height={512}
          style={{ y: decoHeartY }}
          className="will-change-transform pointer-events-none absolute bottom-16 left-4 h-16 w-16 select-none opacity-60 sm:left-16 sm:h-24 sm:w-24"
        />
        <motion.img
          src={flower}
          alt=""
          aria-hidden
          loading="lazy"
          width={512}
          height={512}
          style={{ y: decoFlowerY }}
          className="will-change-transform pointer-events-none absolute right-2 top-1/3 h-20 w-20 select-none opacity-60 sm:right-12 sm:h-28 sm:w-28"
        />

        <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            01 / About Me
          </span>

          {/* Kinetic Scroll-Triggered Text Stage */}
          <div className="mt-8 flex min-h-[260px] flex-col items-center justify-center sm:min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.id}
                initial={{ opacity: 0, y: 28, scale: 0.92, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -24, scale: 1.04, filter: "blur(10px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <h2
                  className="font-display font-black tracking-tight leading-[1.02]"
                  style={{ fontSize: "clamp(2.35rem, 6.8vw, 5.4rem)" }}
                >
                  <motion.span
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.38, delay: 0.05 }}
                    className="inline-block text-white"
                  >
                    {scene.lead}
                  </motion.span>{" "}
                  <motion.span
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.42, delay: 0.14 }}
                    className="text-gradient inline-block"
                  >
                    {scene.accent}
                  </motion.span>
                </h2>

                <motion.p
                  initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                  className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-foreground/80 sm:text-xl"
                >
                  {scene.sub}
                </motion.p>

                {scene.chips && (
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                    {scene.chips.map((chip, i) => (
                      <motion.span
                        key={chip}
                        initial={{ opacity: 0, y: 12, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.18 + i * 0.05 }}
                        className="glass rounded-full border border-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white"
                      >
                        {chip}
                      </motion.span>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Scene dots + progress bar */}
          <div className="mx-auto mt-8 flex max-w-sm flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              {kineticScenes.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpToScene(idx)}
                  aria-label={`About scene ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    sceneIndex === idx
                      ? "w-8 bg-primary"
                      : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
                className="gradient-pill h-full"
              />
            </div>
          </div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="gradient-pill mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-xs font-bold uppercase tracking-widest text-primary-foreground"
          >
            Contact Me
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
