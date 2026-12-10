import { useState } from "react";
import { motion } from "motion/react";
import bolt from "@/assets/deco-bolt.png";
import flower from "@/assets/deco-flower-purple.png";
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from "react-icons/fa";
import { useTheme } from "./ThemeContext";

const float = { animate: { y: [0, -14, 0] } };

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const { isLight } = useTheme();

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\n\n${form.message}`,
    );
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "website"}`);
    window.location.href = `mailto:chityalasriram@gmail.com?subject=${subject}&body=${body}`;
  };

  const socialLinks = {
    github: "https://github.com/chityalasriram7522",
    linkedin:
      "https://www.linkedin.com/in/chityala-sriram-a4960030b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BTVxzuQldRS2bRTm5dzPM2g%3D%3D",
    gmail: "mailto:sriramchityala7522@gmail.com",
    twitter: "https://x.com/Chityalaram22",
  };

  if (isLight) {
    return (
      <section
        id="contact"
        className="halftone-cream relative overflow-hidden bg-[#111113] px-4 py-28 text-[#F3E7CE]"
      >
        <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-block border-2 border-[#F3E7CE] bg-[#B11E23] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.25em] text-[#F3E7CE]">
              05 / Contact
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="mt-4 font-black-display uppercase leading-[0.9] tracking-tight text-[#F3E7CE]"
              style={{ fontSize: "clamp(2.5rem, 9vw, 5rem)" }}
            >
              Let&apos;s
              <br />
              Get In
              <br />
              Touch
            </motion.h2>
            <a
              href="mailto:chityalasriram7522@gmail.com"
              className="mt-6 inline-block text-lg font-bold text-[#F3E7CE] underline decoration-[#B11E23] decoration-2 underline-offset-4 transition-colors hover:text-[#B11E23]"
            >
              chityalasriram7522@gmail.com
            </a>
            <div className="mt-6 flex gap-4">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border-2 border-[#F3E7CE] bg-[#B11E23] p-3 text-[#F3E7CE] shadow-[4px_4px_0_#133C68] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#F3E7CE] hover:text-[#111113]"
              >
                <FaGithub size={22} />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border-2 border-[#F3E7CE] bg-[#B11E23] p-3 text-[#F3E7CE] shadow-[4px_4px_0_#133C68] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#F3E7CE] hover:text-[#111113]"
              >
                <FaLinkedin size={22} />
              </a>
              <a
                href={socialLinks.gmail}
                className="rounded-md border-2 border-[#F3E7CE] bg-[#B11E23] p-3 text-[#F3E7CE] shadow-[4px_4px_0_#133C68] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#F3E7CE] hover:text-[#111113]"
              >
                <FaEnvelope size={22} />
              </a>
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border-2 border-[#F3E7CE] bg-[#B11E23] p-3 text-[#F3E7CE] shadow-[4px_4px_0_#133C68] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#F3E7CE] hover:text-[#111113]"
              >
                <FaTwitter size={22} />
              </a>
            </div>
          </div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 28, scale: 0.97, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 rounded-lg border-[3px] border-[#F3E7CE] bg-[#F3E7CE] p-7 text-[#111113] shadow-[8px_8px_0_#B11E23] sm:p-9"
          >
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              required
              placeholder="Full Name*"
              className="border-0 border-b-2 border-[#111113]/30 bg-transparent pb-2 text-sm font-semibold text-[#111113] outline-none placeholder:text-[#111113]/55 focus:border-[#B11E23]"
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                required
                placeholder="Email*"
                className="border-0 border-b-2 border-[#111113]/30 bg-transparent pb-2 text-sm font-semibold text-[#111113] outline-none placeholder:text-[#111113]/55 focus:border-[#B11E23]"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={onChange}
                placeholder="Phone"
                className="border-0 border-b-2 border-[#111113]/30 bg-transparent pb-2 text-sm font-semibold text-[#111113] outline-none placeholder:text-[#111113]/55 focus:border-[#B11E23]"
              />
            </div>
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              rows={3}
              placeholder="Message"
              className="resize-none border-0 border-b-2 border-[#111113]/30 bg-transparent pb-2 text-sm font-semibold text-[#111113] outline-none placeholder:text-[#111113]/55 focus:border-[#B11E23]"
            />
            <button
              type="submit"
              className="mt-2 rounded-md border-2 border-[#111113] bg-[#B11E23] py-3.5 text-xs font-black uppercase tracking-[0.3em] text-[#F3E7CE] shadow-[4px_4px_0_#111113] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#133C68] hover:shadow-[6px_6px_0_#111113]"
            >
              Send
            </button>
          </motion.form>
        </div>

        <footer className="relative mx-auto mt-20 max-w-5xl border-t border-[#F3E7CE]/20 pt-8 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#F3E7CE]/75">
          © {new Date().getFullYear()} Chityala Sri Ram · Collector Edition Portfolio
        </footer>
      </section>
    );
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-white px-4 py-28 text-black">
      <motion.img
        src={bolt}
        alt=""
        aria-hidden
        loading="lazy"
        width={512}
        height={512}
        variants={float}
        animate="animate"
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-2 top-6 h-24 w-24 select-none sm:right-12 sm:h-36 sm:w-36"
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
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="pointer-events-none absolute bottom-10 left-2 h-20 w-20 select-none sm:left-10 sm:h-28 sm:w-28"
      />

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-black-display uppercase leading-[0.9] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 9vw, 5rem)" }}
          >
            Let&apos;s
            <br />
            Get In
            <br />
            Touch
          </motion.h2>
          <a
            href="mailto:chityalasriram7522@gmail.com"
            className="mt-6 inline-block text-lg font-semibold underline decoration-2 underline-offset-4 hover:text-primary"
          >
            chityalasriram7522@gmail.com
          </a>
          <div className="mt-6 flex gap-5">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-110"
            >
              <FaGithub size={28} />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-110"
            >
              <FaLinkedin size={28} />
            </a>
            <a href={socialLinks.gmail} className="transition-transform hover:scale-110">
              <FaEnvelope size={28} />
            </a>
            <a
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-110"
            >
              <FaTwitter size={28} />
            </a>
          </div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-6"
        >
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            required
            placeholder="Full Name*"
            className="border-0 border-b border-black/30 bg-transparent pb-2 text-sm outline-none placeholder:text-black/50 focus:border-black"
          />
          <div className="grid gap-6 sm:grid-cols-2">
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              required
              placeholder="Email*"
              className="border-0 border-b border-black/30 bg-transparent pb-2 text-sm outline-none placeholder:text-black/50 focus:border-black"
            />
            <input
              name="phone"
              value={form.phone}
              onChange={onChange}
              placeholder="Phone"
              className="border-0 border-b border-black/30 bg-transparent pb-2 text-sm outline-none placeholder:text-black/50 focus:border-black"
            />
          </div>
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            rows={3}
            placeholder="Message"
            className="resize-none border-0 border-b border-black/30 bg-transparent pb-2 text-sm outline-none placeholder:text-black/50 focus:border-black"
          />
          <button
            type="submit"
            className="mt-2 rounded-full border-2 border-black/80 py-3.5 text-xs font-bold uppercase tracking-[0.3em] text-black transition-colors hover:bg-black hover:text-white"
          >
            Send
          </button>
        </motion.form>
      </div>

      <footer className="relative mx-auto mt-20 max-w-5xl border-t border-black/10 pt-8 text-center text-sm text-black/50">
        {/* © {new Date().getFullYear()} Chityala Sri Ram · Built with React, Tailwind & Motion */}
      </footer>
    </section>
  );
}
