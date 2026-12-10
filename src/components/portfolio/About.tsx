import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import chrome from "@/assets/deco-chrome.png";
import heart from "@/assets/deco-heart.png";
import flower from "@/assets/deco-flower-purple.png";
import { useTheme } from "./ThemeContext";

const float = {
  animate: { y: [0, -14, 0] },
};

export function About() {
  const { isLight } = useTheme();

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
    <section id="about" className="relative overflow-hidden px-4 py-28">
      <motion.img
        src={chrome}
        alt=""
        aria-hidden
        loading="lazy"
        width={512}
        height={512}
        variants={float}
        animate="animate"
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-2 top-10 h-32 w-32 select-none sm:left-10 sm:h-28 sm:w-28"
      />
      <motion.img
        src={heart}
        alt=""
        aria-hidden
        loading="lazy"
        width={512}
        height={512}
        variants={float}
        animate="animate"
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute bottom-16 left-3 h-16 w-16 select-none sm:left-16 sm:h-24 sm:w-24"
      />
      <motion.img
        src={flower}
        alt=""
        aria-hidden
        loading="lazy"
        width={512}
        height={512}
        variants={float}
        animate="animate"
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="pointer-events-none absolute right-2 top-1/3 h-20 w-20 select-none sm:right-12 sm:h-32 sm:w-32"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
          01 / About
        </span>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="chrome-text mt-4 font-black-display uppercase leading-[0.85] tracking-tight"
          style={{ fontSize: "clamp(2.75rem, 12vw, 8rem)" }}
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mt-10 max-w-2xl text-base font-medium leading-relaxed text-foreground/80 sm:text-lg"
        >
          Aspiring Software Engineer passionate about building technology that solves real-world problems. I enjoy turning ideas into practical applications, from AI-powered multi-agent systems and intelligent assistants to full-stack web platforms. Experienced in working with Java, Python, React.js, SQL, Generative AI, RAG, and AI Agents. I believe in learning by building, experimenting with emerging technologies, and continuously improving my problem-solving skills. Always curious about how technology can create smarter and more meaningful solutions.
          <br />
          <br />
          I don&apos;t just learn technology; I enjoy building with it!
        </motion.p>

        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="gradient-pill mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 text-xs font-bold uppercase tracking-widest text-primary-foreground"
        >
          Contact Me
          <ArrowRight className="h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}
