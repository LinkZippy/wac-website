"use client";

import { motion } from "motion/react";
import { Instagram, Linkedin, Mail } from "lucide-react";

const CONTACTS = [
  {
    Icon: Linkedin,
    platform: "LinkedIn",
    value: "World Affairs Council",
    href: "https://www.linkedin.com/company/world-affairs-council-at-the-dickey-center",
  },
  {
    Icon: Instagram,
    platform: "Instagram",
    value: "@wac.dartmouth",
    href: "https://instagram.com/wac.dartmouth",
  },
  {
    Icon: Mail,
    platform: "Email",
    value: "World.Affairs.Council@dartmouth.edu",
    href: "mailto:World.Affairs.Council@dartmouth.edu",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#1DB87E] px-6 py-28 md:px-12"
    >
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-white/10 blur-2xl" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl font-bold tracking-[-0.035em] text-white md:text-5xl"
        >
          Get In Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-5 max-w-2xl text-lg font-[450] leading-relaxed text-white/85"
        >
          We&apos;d love to hear from you — whether you&apos;re interested in
          joining, collaborating, or just learning more about what we do.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
          }}
          className="mt-14 flex flex-col items-stretch justify-center gap-6 md:flex-row"
        >
          {CONTACTS.map(({ Icon, platform, value, href }) => (
            <motion.a
              key={platform}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -6 }}
              className="flex flex-1 flex-col items-center gap-3 rounded-2xl border border-white/30 bg-white/15 p-8 backdrop-blur-sm transition-all hover:bg-white/25"
            >
              <Icon size={32} className="text-white" />
              <span className="text-lg font-semibold tracking-tight text-white">
                {platform}
              </span>
              <span className="text-sm font-[450] break-all text-white/85">{value}</span>
            </motion.a>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-sm font-normal text-white/60"
        >
          © 2026 World Affairs Council at The Dickey Center, Dartmouth College
        </motion.p>
      </div>
    </section>
  );
}
