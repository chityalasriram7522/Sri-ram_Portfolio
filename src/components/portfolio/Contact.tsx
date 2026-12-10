import { useState } from "react";
import { motion } from "motion/react";
import bolt from "@/assets/deco-bolt.png";
import flower from "@/assets/deco-flower-purple.png";
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from "react-icons/fa";

const float = { animate: { y: [0, -14, 0] } };

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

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
  linkedin: "https://www.linkedin.com/in/chityala-sriram-a4960030b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BTVxzuQldRS2bRTm5dzPM2g%3D%3D",
  gmail: "mailto:sriramchityala7522@gmail.com",
  twitter: "https://x.com/Chityalaram22",
};

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-[#080808] px-4 py-28 text-white">
      {/* Subtle red & electric blue atmospheric glows */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-[380px] w-[380px] rounded-full bg-[#E62429]/14 blur-[150px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-[380px] w-[380px] rounded-full bg-[#1677FF]/14 blur-[150px]" />

      {/* floating 3D decorations */}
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
        className="pointer-events-none absolute right-2 top-6 h-24 w-24 select-none opacity-75 sm:right-12 sm:h-36 sm:w-36"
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
        className="pointer-events-none absolute bottom-10 left-2 h-20 w-20 select-none opacity-75 sm:left-10 sm:h-28 sm:w-28"
      />

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        {/* Left: headline */}
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#E62429]">
            05 / Contact
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="chrome-text mt-3 font-black-display uppercase leading-[0.9] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 9vw, 5rem)" }}
          >
            Let's
            <br />
            Get In
            <br />
            Touch
          </motion.h2>
          <a
            href="mailto:chityalasriram7522@gmail.com"
            className="mt-6 inline-block text-lg font-semibold text-[#A1A1AA] underline decoration-[#E62429]/60 decoration-2 underline-offset-4 transition-colors hover:text-white"
          >
            chityalasriram7522@gmail.com
          </a>
          <div className="mt-6 flex gap-4">
  <a
    href={socialLinks.github}
    target="_blank"
    rel="noopener noreferrer"
    className="glass glow-border rounded-xl p-3 text-white transition-transform hover:scale-110"
  >
    <FaGithub size={22} />
  </a>

  <a
    href={socialLinks.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    className="glass glow-border rounded-xl p-3 text-white transition-transform hover:scale-110"
  >
    <FaLinkedin size={22} />
  </a>

  <a
    href={socialLinks.gmail}
    className="glass glow-border rounded-xl p-3 text-white transition-transform hover:scale-110"
  >
    <FaEnvelope size={22} />
  </a>

  <a
    href={socialLinks.twitter}
    target="_blank"
    rel="noopener noreferrer"
    className="glass glow-border rounded-xl p-3 text-white transition-transform hover:scale-110"
  >
    <FaTwitter size={22} />
  </a>
</div>
        </div>

        {/* Right: form */}
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass glow-border flex flex-col gap-6 rounded-3xl p-7 sm:p-9"
        >
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            required
            placeholder="Full Name*"
            className="border-0 border-b border-white/20 bg-transparent pb-2 text-sm text-white outline-none placeholder:text-[#A1A1AA] focus:border-[#1677FF]"
          />
          <div className="grid gap-6 sm:grid-cols-2">
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              required
              placeholder="Email*"
              className="border-0 border-b border-white/20 bg-transparent pb-2 text-sm text-white outline-none placeholder:text-[#A1A1AA] focus:border-[#1677FF]"
            />
            <input
              name="phone"
              value={form.phone}
              onChange={onChange}
              placeholder="Phone"
              className="border-0 border-b border-white/20 bg-transparent pb-2 text-sm text-white outline-none placeholder:text-[#A1A1AA] focus:border-[#1677FF]"
            />
          </div>
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            rows={3}
            placeholder="Message"
            className="resize-none border-0 border-b border-white/20 bg-transparent pb-2 text-sm text-white outline-none placeholder:text-[#A1A1AA] focus:border-[#1677FF]"
          />
          <button
            type="submit"
            className="gradient-pill mt-2 rounded-full py-3.5 text-xs font-bold uppercase tracking-[0.3em] text-white"
          >
            Send
          </button>
        </motion.form>
      </div>

      <footer className="relative mx-auto mt-20 max-w-5xl border-t border-white/10 pt-8 text-center text-sm text-[#A1A1AA]">
        © {new Date().getFullYear()} Chityala Sri Ram · Built with React, Tailwind &amp; Motion
      </footer>
    </section>
  );
}
