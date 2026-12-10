import { motion } from "motion/react";
import {
  GraduationCap,
  Code2,
  BarChart3,
  Cloud,
  Bot,
  Sparkles,
  Layers,
  Cpu,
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

type Certification = { issuer: string; title: string; icon: LucideIcon };

const certifications: Certification[] = [
  { issuer: "DSA", title: "Java Deep Dive", icon: Code2 },
  { issuer: "Cloud", title: "Python for AWS", icon: Cloud },
  { issuer: "Agentic AI", title: "Oracle Agentic AI", icon: Bot },
  { issuer: "Deloitte", title: "Data Analytics", icon: BarChart3 },
  { issuer: "TechAugusta", title: "Python Certification", icon: Code2 },
  { issuer: "Infosys Springboard", title: "Prompt Engineering", icon: Sparkles },
  { issuer: "Infosys Springboard", title: "Full Stack Development", icon: Layers },
  { issuer: "NVIDIA", title: "AI For All: From Basics to GenAI Practice", icon: Cpu },
];

const midIndex = Math.ceil(certifications.length / 2);
const leftCertifications = certifications.slice(0, midIndex);
const rightCertifications = certifications.slice(midIndex);

function CertificationCard({
  cert,
  index,
  isLight,
}: {
  cert: Certification;
  index: number;
  isLight: boolean;
}) {
  const Icon = cert.icon;

  if (isLight) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.96, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="comic-panel flex items-center gap-4 rounded-lg p-4"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border-2 border-[#111113] bg-[#B11E23] text-[#F3E7CE]">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-[#133C68]">
            {cert.issuer}
          </span>
          <span className="font-extrabold text-[#111113]">{cert.title}</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="glass flex items-center gap-4 rounded-2xl p-4 transition-shadow hover:glow"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <span className="block text-xs font-medium uppercase tracking-wider text-primary">
          {cert.issuer}
        </span>
        <span className="font-medium">{cert.title}</span>
      </div>
    </motion.div>
  );
}

export function Education() {
  const { isLight } = useTheme();

  return (
    <section
      id="education"
      className={
        isLight
          ? "halftone-bg relative border-b-2 border-[#111113] bg-[#F3E7CE] px-4 py-24 text-[#111113]"
          : "relative px-4 py-24"
      }
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle index="04 / Education" outline="Education" highlight="& Certs" />

        <div className="mt-12 grid gap-16 lg:grid-cols-12 lg:gap-20">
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
                  <p className={`mt-1 ${isLight ? "font-medium text-[#3b373b]" : "text-muted-foreground"}`}>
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

          <div className="lg:col-span-8 lg:pl-8">
            <h2
              className={`mb-8 font-black-display text-3xl uppercase tracking-wide sm:text-4xl ${
                isLight ? "text-[#B11E23]" : "text-gradient"
              }`}
            >
              Certifications
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="grid content-start gap-3">
                {leftCertifications.map((cert, i) => (
                  <CertificationCard
                    key={`${cert.issuer}-${cert.title}`}
                    cert={cert}
                    index={i}
                    isLight={isLight}
                  />
                ))}
              </div>
              <div className="grid content-start gap-3">
                {rightCertifications.map((cert, i) => (
                  <CertificationCard
                    key={`${cert.issuer}-${cert.title}`}
                    cert={cert}
                    index={i + midIndex}
                    isLight={isLight}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
