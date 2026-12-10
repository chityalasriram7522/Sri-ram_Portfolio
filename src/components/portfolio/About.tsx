import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import chrome from "@/assets/deco-chrome.png";
import heart from "@/assets/deco-heart.png";
import flower from "@/assets/deco-flower-purple.png";

const float = {
  animate: { y: [0, -14, 0] },
};

export function About() {
  return (
    <section id="about" className="relative overflow-hidden px-4 py-28">
      {/* floating 3D decorations */}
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
          className="chrome-text-dark mt-4 font-black-display uppercase leading-[0.85] tracking-tight"
          style={{ fontSize: "clamp(2.75rem, 12vw, 8rem)" }}
        >
          About Me
        </motion.h2>

        {/* Carved crimson paper-cut showcase card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="crimson-stage paper-cut relative mx-auto mt-10 overflow-hidden rounded-[36px] border border-white/60 px-6 py-10 text-white sm:px-12 sm:py-12"
        >
          <p className="relative z-10 mx-auto max-w-2xl text-base font-medium leading-relaxed text-white/95 sm:text-lg">
            Aspiring Software Engineer passionate about building technology that solves real-world problems. I enjoy turning ideas into practical applications, from AI-powered multi-agent systems and intelligent assistants to full-stack web platforms. Experienced in working with Java, Python, React.js, SQL, Generative AI, RAG, and AI Agents. I believe in learning by building, experimenting with emerging technologies, and continuously improving my problem-solving skills. Always curious about how technology can create smarter and more meaningful solutions.
            <br />
            <br />
            <span className="font-bold text-[#dfc082]">
              I don&apos;t just learn technology; I enjoy building with it!
            </span>
          </p>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative z-10 mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#9e1316] shadow-lg transition-transform hover:-translate-y-0.5"
          >
            Contact Me
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
