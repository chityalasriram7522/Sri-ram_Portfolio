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

function CertificationCard({ cert, index }: { cert: Certification; index: number }) {
  const Icon = cert.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="flex items-center gap-4 rounded-2xl border border-[#9e1316]/12 bg-white p-4 shadow-[0_12px_28px_-14px_rgba(158,19,22,0.18)] transition-all hover:border-[#b91c1f]/35 hover:shadow-[0_18px_36px_-12px_rgba(158,19,22,0.28)]"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#b91c1f]/10 text-[#9e1316]">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-wider text-[#b91c1f]">
          {cert.issuer}
        </span>
        <span className="font-semibold text-[#1b1a1d]">{cert.title}</span>
      </div>
    </motion.div>
  );
}

export function Education() {
  return (
    <section id="education" className="relative bg-[#f7f6f7] px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle index="04 / Education" outline="Education" highlight="& Certs" />


        <div className="mt-12 grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Timeline */}
          <div className="lg:col-span-4">
            <h2 className="mb-8 font-display text-3xl font-semibold sm:text-4xl">
              Education <span className="text-gradient">Timeline</span>
            </h2>
            <div className="relative border-l border-[#9e1316]/25 pl-8">
              {education.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative pb-8"
                >
                  <span className="absolute -left-[42px] flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground glow">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-medium uppercase tracking-widest text-primary">
                    {item.period}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.place}</p>
                  <span className="mt-3 inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    {item.note}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-8 lg:pl-8">
            <h2 className="mb-8 font-black-display text-3xl uppercase tracking-wide text-gradient sm:text-4xl">
              Certifications
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="grid gap-3 content-start">
                {leftCertifications.map((cert, i) => (
                  <CertificationCard key={`${cert.issuer}-${cert.title}`} cert={cert} index={i} />
                ))}
              </div>
              <div className="grid gap-3 content-start">
                {rightCertifications.map((cert, i) => (
                  <CertificationCard
                    key={`${cert.issuer}-${cert.title}`}
                    cert={cert}
                    index={i + midIndex}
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
