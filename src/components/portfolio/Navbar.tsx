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
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
          scrolled
            ? "border border-[#c9a66b]/30 bg-[#191819]/92 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.55)] backdrop-blur-md"
            : "border border-white/10 bg-[#191819]/75 backdrop-blur-md"
        }`}
      >
        <a
          href="#home"
          className="rounded-lg bg-gradient-to-b from-[#dfc082] to-[#b08744] px-3.5 py-1.5 font-display text-base font-black tracking-tight text-[#191819] shadow-md"
        >
          SRI RAM.
        </a>

        <ul className="hidden items-center gap-2 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-widest text-white/75 transition-colors hover:text-[#dfc082]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-gradient-to-r from-[#b91c1f] to-[#d9383a] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition-all hover:shadow-[0_0_24px_rgba(217,56,58,0.55)] md:inline-block"
        >
          Contact Me
        </a>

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
