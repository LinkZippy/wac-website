"use client";

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import TextType from "@/components/reactbits/TextType";
import SplitText from "@/components/reactbits/SplitText";
import LogoMark from "@/components/ui/logo-mark";
import { HeroParallax, type ParallaxItem } from "@/components/ui/hero-parallax";

const EASE = [0.16, 1, 0.3, 1] as const;

const headlineLines = [
  { text: "Hello! We are the", color: "#1A2E2A" },
  { text: "World Affairs", color: "#1A2E2A" },
  { text: "Council.", color: "#1DB87E" },
];

const PHOTO = {
  meeting: "/images/parallax/meeting-room.jpg",
  prez: "/images/parallax/maya-malique.jpg",
  dickey: "/images/parallax/dickey-center.jpg",
  team2: "/images/parallax/team2.jpg",
  board: "/images/parallax/team.jpg",
  conference: "/images/parallax/conference.jpg",
} as const;

/**
 * 15 slots filled from six photos on a 6-cycle. Because 5 (the row length) and
 * 6 are coprime, no shot repeats beside itself in a row or within a column.
 */
const PARALLAX_ITEMS: ParallaxItem[] = [
  // Row 1
  { title: "Our Weekly Meetings", thumbnail: PHOTO.meeting },
  { title: "Discussing Current Events", thumbnail: PHOTO.team2 },
  { title: "The Team at the Dickey Center", link: "#meet-the-board", thumbnail: PHOTO.dickey },
  { title: "Our Prez: Maya & Malique!", link: "#meet-the-board", thumbnail: PHOTO.prez },
  { title: "Meet the Board!", link: "#meet-the-board", thumbnail: PHOTO.board },

  // Row 2
  { title: "Harvard Conference Trip", thumbnail: PHOTO.conference },
  { title: "Our Weekly Meetings", thumbnail: PHOTO.meeting },
  { title: "Our Prez: Maya & Malique!", link: "#meet-the-board", thumbnail: PHOTO.prez },
  { title: "The Team at the Dickey Center", link: "#meet-the-board", thumbnail: PHOTO.dickey },
  { title: "Discussing Current Events", thumbnail: PHOTO.team2 },

  // Row 3
  { title: "Meet the Board!", thumbnail: PHOTO.board },
  { title: "Harvard Conference Trip", thumbnail: PHOTO.conference },
  { title: "Our Weekly Meetings", thumbnail: PHOTO.meeting },
  { title: "Our Prez: Maya & Malique!", link: "#meet-the-board", thumbnail: PHOTO.prez },
  { title: "The Team at the Dickey Center", link: "#meet-the-board", thumbnail: PHOTO.dickey },
];

function HeroHeader() {
  return (
    <div className="relative left-0 top-0 mx-auto w-full max-w-7xl px-6 pb-6 pt-24 md:px-4 md:pb-10 md:pt-28">
      <div className="flex flex-col items-center gap-14 lg:flex-row lg:gap-10">
        {/* Left column */}
        <div className="w-full lg:w-[55%]">
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1DB87E] md:text-xs"
          >
            World Affairs Council at the Dickey Center
          </motion.p>

          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-[-0.04em] text-[#1A2E2A] sm:text-6xl xl:text-7xl">
            {headlineLines.map((line) => (
              <span key={line.text} className="block" style={{ color: line.color }}>
                <SplitText
                  tag="span"
                  text={line.text}
                  delay={35}
                  duration={0.8}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 60 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                  textAlign="left"
                  className="leading-[1.05]"
                />
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
            className="mt-7 min-h-[64px] max-w-xl text-lg font-[450] leading-relaxed text-[#3D5450] sm:min-h-[36px] md:text-xl"
          >
            <TextType
              as="span"
              text={[
                "Bridging academic theory with real-world impact.",
                "Student-led consulting for global nonprofits.",
                "Where diverse perspectives meet international challenges.",
                "Building tomorrow's global leaders, today.",
              ]}
              typingSpeed={60}
              deletingSpeed={30}
              pauseDuration={2200}
              showCursor
              cursorCharacter="|"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#past-work"
              className="rounded-full bg-[#1DB87E] px-8 py-3.5 text-sm font-semibold tracking-tight text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#158F5F] hover:shadow-lg"
            >
              Our Work
            </a>
            <a
              href="#meet-the-board"
              className="rounded-full border-2 border-[#1DB87E] px-8 py-3.5 text-sm font-semibold tracking-tight text-[#1DB87E] transition-all hover:-translate-y-0.5 hover:bg-[#E8FBF3]"
            >
              Meet the Board
            </a>
          </motion.div>
        </div>

        {/* Right column — logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          className="flex w-full items-center justify-center lg:w-[45%]"
        >
          <motion.div
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="rounded-full"
            style={{ boxShadow: "0 0 120px rgba(29, 184, 126, 0.25)" }}
          >
            <LogoMark size={320} className="max-w-[70vw]" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#who-we-are"
        aria-label="Scroll to next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="mt-10 flex justify-center text-[#1DB87E]"
      >
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="block"
        >
          <ChevronDown size={32} strokeWidth={2} />
        </motion.span>
      </motion.a>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="relative bg-white">
      {/* Soft ambient wash behind the parallax stage */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[#E8FBF3] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-[30vh] h-[380px] w-[380px] rounded-full bg-[#EAF7F9] blur-3xl" />

      <HeroParallax products={PARALLAX_ITEMS} header={<HeroHeader />} />
    </section>
  );
}
