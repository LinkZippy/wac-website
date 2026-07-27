"use client";

import { motion } from "motion/react";
import { Globe2, Handshake, MapPin } from "lucide-react";
import { containerVariants, itemUp } from "@/lib/motion";

const STATS = [
  { Icon: Globe2, value: "30+ members", label: "and growing" },
  {
    Icon: Handshake,
    value: "2 Consulting Projects",
    label: "with global nonprofits",
  },
  { Icon: MapPin, value: "Dartmouth College", label: "Hanover, NH" },
];

export default function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      className="relative overflow-hidden bg-[#EAF7F9] bg-cover bg-center"
      style={{ backgroundImage: "url('/images/meeting-photo.jpg')" }}
    >
      {/* tinted, blurred overlay so text stays legible over the photo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.88) 0%, rgba(234,247,249,0.88) 100%)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 mx-auto max-w-[900px] px-6 py-28 text-center"
      >
        <motion.p
          variants={itemUp}
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#1DB87E]"
        >
          Who We Are
        </motion.p>

        <motion.h2
          variants={itemUp}
          className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.035em] text-[#1A2E2A] md:text-5xl"
        >
          Where Global Minds Come Together
        </motion.h2>

        <motion.div
          variants={itemUp}
          className="mx-auto mt-7 h-[3px] w-[60px] rounded-full bg-[#1DB87E]"
        />

        <motion.p
          variants={itemUp}
          className="mt-9 text-lg font-[450] leading-relaxed text-[#3D5450]"
        >
          The World Affairs Council at Dartmouth&apos;s Dickey Center is a
          student-led organization dedicated to bringing global challenges into
          the classroom — and taking student solutions out into the world. Our
          mission is to involve Dartmouth students in solving critical global
          challenges by bridging academic theory with the delivery of quality
          consulting services for nonprofits and advocacy organizations.
        </motion.p>

        <motion.p
          variants={itemUp}
          className="mt-6 text-lg font-[450] leading-relaxed text-[#3D5450]"
        >
          Our community thrives on diversity. Drawing members from across
          countries, disciplines, and perspectives, we build a collective
          knowledge base that lets us analyze complex international problems from
          every angle. Through weekly meetings, student-led presentations, policy
          simulations, and skills workshops, we cultivate globally-minded leaders
          who don&apos;t just study the world — they actively shape it.
        </motion.p>

        <motion.div
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } },
          }}
          className="mt-14 grid gap-5 sm:grid-cols-3"
        >
          {STATS.map(({ Icon, value, label }) => (
            <motion.div
              key={value}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                show: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-[#1DB87E]/30 bg-white/85 px-5 py-8 shadow-sm backdrop-blur-sm"
            >
              <Icon
                size={26}
                strokeWidth={1.6}
                className="mx-auto text-[#1DB87E]"
              />
              <div className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#1DB87E] lg:text-[28px]">
                {value}
              </div>
              <div className="mt-1.5 text-sm text-[#7A9B97]">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
