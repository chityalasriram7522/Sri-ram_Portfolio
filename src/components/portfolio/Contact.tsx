import { useState } from "react";
import { motion } from "motion/react";
import bolt from "@/assets/deco-bolt.png";
import flower from "@/assets/deco-flower-purple.png";
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from "react-icons/fa";
import { PaperWaveBottom } from "./PaperWave";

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
    <section id="contact" className="crimson-stage relative overflow-hidden px-4 pt-36 pb-20 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 rotate-180">
        <PaperWaveBottom fill="#f7f6f7" accent="#ffffff" />
      </div>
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
        {/* Left: headline */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-black-display uppercase leading-[0.9] tracking-tight"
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
            className="mt-6 inline-block text-lg font-semibold text-[#dfc082] underline decoration-2 underline-offset-4 hover:text-white"
          >
            chityalasriram7522@gmail.com
          </a>
          <div className="mt-6 flex gap-5">
  <a
    href={socialLinks.github}
    target="_blank"
    rel="noopener noreferrer"
    className="rounded-full bg-white/15 p-3 text-white transition-all hover:scale-110 hover:bg-white hover:text-[#9e1316]"
  >
    <FaGithub size={22} />
  </a>

  <a
    href={socialLinks.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    className="rounded-full bg-white/15 p-3 text-white transition-all hover:scale-110 hover:bg-white hover:text-[#9e1316]"
  >
    <FaLinkedin size={22} />
  </a>

  <a
    href={socialLinks.gmail}
    className="rounded-full bg-white/15 p-3 text-white transition-all hover:scale-110 hover:bg-white hover:text-[#9e1316]"
  >
    <FaEnvelope size={22} />
  </a>

  <a
    href={socialLinks.twitter}
    target="_blank"
    rel="noopener noreferrer"
    className="rounded-full bg-white/15 p-3 text-white transition-all hover:scale-110 hover:bg-white hover:text-[#9e1316]"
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
          className="paper-cut flex flex-col gap-6 rounded-[28px] bg-white p-7 text-[#1b1a1d] sm:p-9"
        >
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            required
            placeholder="Full Name*"
            className="border-0 border-b border-[#1b1a1d]/25 bg-transparent pb-2 text-sm outline-none placeholder:text-[#5e5659] focus:border-[#b91c1f]"
          />
          <div className="grid gap-6 sm:grid-cols-2">
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              required
              placeholder="Email*"
              className="border-0 border-b border-[#1b1a1d]/25 bg-transparent pb-2 text-sm outline-none placeholder:text-[#5e5659] focus:border-[#b91c1f]"
            />
            <input
              name="phone"
              value={form.phone}
              onChange={onChange}
              placeholder="Phone"
              className="border-0 border-b border-[#1b1a1d]/25 bg-transparent pb-2 text-sm outline-none placeholder:text-[#5e5659] focus:border-[#b91c1f]"
            />
          </div>
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            rows={3}
            placeholder="Message"
            className="resize-none border-0 border-b border-[#1b1a1d]/25 bg-transparent pb-2 text-sm outline-none placeholder:text-[#5e5659] focus:border-[#b91c1f]"
          />
          <button
            type="submit"
            className="mt-2 rounded-full bg-gradient-to-r from-[#8f1014] to-[#c82327] py-3.5 text-xs font-bold uppercase tracking-[0.3em] text-white shadow-md transition-all hover:shadow-[0_12px_28px_-6px_rgba(158,19,22,0.55)]"
          >
            Send
          </button>
        </motion.form>
      </div>

      <footer className="relative mx-auto mt-20 max-w-5xl border-t border-white/15 pt-8 text-center text-sm text-white/70">
        © {new Date().getFullYear()} Chityala Sri Ram
      </footer>
    </section>
  );
}
