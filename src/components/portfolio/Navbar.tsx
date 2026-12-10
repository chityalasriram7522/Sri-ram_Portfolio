import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <nav
        className={`relative mx-auto flex h-14 max-w-full items-center justify-between border-b px-4 transition-all duration-300 sm:px-10 ${
          scrolled
            ? "border-[#c9a66b]/35 bg-[#191819]/95 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
            : "border-white/10 bg-[#191819]/90 backdrop-blur-md"
        }`}
      >
        <ul className="hidden items-center gap-5 md:flex">
          {links.slice(0, 3).map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-[#dfc082]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Centered hanging gold ribbon badge matching reference */}
        <a
          href="#home"
          className="relative top-2 z-10 flex flex-col items-center bg-gradient-to-b from-[#dfc082] via-[#c7a05d] to-[#9f7836] px-6 py-2.5 text-[#191819] shadow-[0_10px_24px_rgba(0,0,0,0.45)] md:absolute md:left-1/2 md:-translate-x-1/2"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 86%, 50% 100%, 0 86%)" }}
        >
          <span className="font-display text-sm font-black tracking-[0.18em]">SRI RAM</span>
          <span className="text-[8px] font-bold uppercase tracking-[0.28em] opacity-80">
            PORTFOLIO
          </span>
        </a>

        <div className="hidden items-center gap-5 md:flex">
          {links.slice(3).map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-[#dfc082]"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-2xl border border-[#c9a66b]/25 bg-[#191819]/95 p-3 backdrop-blur-md md:hidden"
          >
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 text-sm font-semibold uppercase tracking-widest text-white/80 transition-colors hover:bg-white/10 hover:text-[#dfc082]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
