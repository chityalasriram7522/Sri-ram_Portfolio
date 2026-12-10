import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeContext";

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
  const [active, setActive] = useState("#home");
  const { isLight, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", "about", "skills", "projects", "education", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navClass = isLight
    ? `mx-auto flex max-w-7xl items-center justify-between rounded-lg border-2 border-[#111113] bg-[#F3E7CE] px-4 py-2.5 text-[#111113] transition-all duration-300 ${
        scrolled ? "shadow-[6px_6px_0_#111113]" : "shadow-[4px_4px_0_#111113]"
      }`
    : `mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
        scrolled ? "glass" : "border border-transparent"
      }`;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 px-4 ${isLight ? "pt-3" : "pt-4"}`}
    >
      <nav className={navClass}>
        <a
          href="#home"
          onClick={() => setActive("#home")}
          className={`flex items-center gap-2 font-display font-black tracking-tight ${
            isLight ? "text-lg uppercase text-[#111113]" : "text-xl text-white"
          }`}
        >
          {isLight && (
            <span className="border-2 border-[#111113] bg-[#B11E23] px-2 py-0.5 text-xs font-black text-[#F3E7CE]">
              #01
            </span>
          )}
          <span>
            SRI RAM{!isLight && <span className="text-gradient">.</span>}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setActive(l.href)}
                  className={`relative px-3.5 py-1.5 text-xs uppercase tracking-widest transition-colors ${
                    isLight
                      ? `rounded-md font-extrabold ${
                          isActive ? "text-[#F3E7CE]" : "text-[#111113] hover:text-[#B11E23]"
                        }`
                      : `rounded-lg font-semibold ${
                          isActive ? "text-white" : "text-muted-foreground hover:text-foreground"
                        }`
                  }`}
                >
                  {isActive && isLight && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-md border-2 border-[#111113] bg-[#B11E23]"
                    />
                  )}
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to Dark UI" : "Switch to Light Comic UI"}
            title={isLight ? "Switch to Dark UI" : "Switch to Light Comic UI"}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
              isLight
                ? "rounded-md border-2 border-[#111113] bg-[#F5EFE2] text-[#111113] shadow-[3px_3px_0_#111113] hover:bg-[#111113] hover:text-[#F5EFE2]"
                : "glass rounded-full text-foreground hover:bg-white/10"
            }`}
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            <span className="hidden sm:inline">{isLight ? "Dark" : "Light"}</span>
          </button>

          <a
            href="#contact"
            className={
              isLight
                ? "hidden rounded-md border-2 border-[#111113] bg-[#133C68] px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-[#F3E7CE] shadow-[3px_3px_0_#111113] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#111113] md:inline-block"
                : "gradient-pill hidden rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-primary-foreground md:inline-block"
            }
          >
            Contact Me
          </a>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className={`p-2 md:hidden ${
              isLight
                ? "rounded-md border-2 border-[#111113] text-[#111113]"
                : "rounded-lg text-foreground"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={
              isLight
                ? "mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-lg border-2 border-[#111113] bg-[#F3E7CE] p-3 text-[#111113] shadow-[6px_6px_0_#111113] md:hidden"
                : "glass mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-2xl p-3 md:hidden"
            }
          >
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={
                    isLight
                      ? "block rounded-md px-4 py-2.5 text-sm font-extrabold uppercase tracking-widest transition-colors hover:bg-[#B11E23] hover:text-[#F3E7CE]"
                      : "block rounded-lg px-4 py-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                  }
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
