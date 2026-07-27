"use client";

import { motion } from "motion/react";
import PlaceholderImage from "@/components/ui/placeholder-image";
import { containerVariants, itemUp, itemScale } from "@/lib/motion";

const BOARD = [
  { role: "Co-President" },
  { role: "Co-President" },
  { role: "Director of Education" },
  { role: "Director of Consulting" },
  { role: "Director of Public Relations" },
  { role: "Secretary" },
  { role: "Treasurer" },
  { role: "Executive Assistant" },
  { role: "Executive Assistant" },
];

export default function MeetTheBoardSection() {
  return (
    <section id="meet-the-board" className="bg-white px-6 py-28 md:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.p
            variants={itemUp}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#1DB87E]"
          >
            The Team
          </motion.p>
          <motion.h2
            variants={itemUp}
            className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.035em] text-[#1A2E2A] md:text-5xl"
          >
            Meet the Board
          </motion.h2>
          <motion.p variants={itemUp} className="mt-5 text-lg font-[450] text-[#7A9B97]">
            The passionate students driving WAC forward.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BOARD.map((member, i) => (
            <motion.div
              key={`${member.role}-${i}`}
              variants={itemScale}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center rounded-2xl border border-[#D0EEEA] bg-white p-6 text-center shadow-md transition-colors hover:border-[#1DB87E] hover:shadow-lg"
            >
              <PlaceholderImage
                label="Photo coming soon"
                className="h-[120px] w-[120px] !rounded-full"
              />
              <span className="mt-5 rounded-full bg-[#E8FBF3] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1DB87E]">
                {member.role}
              </span>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-[#1A2E2A]">
                [Name TBD]
              </h3>
              <p className="mt-1 text-sm font-[450] text-[#7A9B97]">—</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
