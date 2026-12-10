import { motion } from "motion/react";

export function SectionTitle({
  index,
  outline,
  highlight,
  dark = false,
  className = "",
}: {
  index: string;
  outline: string;
  highlight?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <span
        className={`inline-block border-2 px-3 py-1 text-[11px] font-black uppercase tracking-[0.25em] ${
          dark
            ? "border-[#F3E7CE] bg-[#B11E23] text-[#F3E7CE]"
            : "border-[#111113] bg-[#B11E23] text-[#F3E7CE] shadow-[3px_3px_0_#111113]"
        }`}
      >
        {index}
      </span>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mt-4 font-display font-black uppercase leading-[0.88] tracking-tighter"
        style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
      >
        <span className={dark ? "outline-text-cream" : "outline-text"}>{outline}</span>
        {highlight ? (
          <span className={dark ? "text-[#F3E7CE]" : "text-[#B11E23]"}> {highlight}</span>
        ) : null}
      </motion.h2>
    </div>
  );
}
