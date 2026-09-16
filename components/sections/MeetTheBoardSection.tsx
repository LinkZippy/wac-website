"use client";

import { motion } from "motion/react";
import PlaceholderImage from "@/components/ui/placeholder-image";
// Portraits are served from the `public/execs` folder.
import { containerVariants, itemUp, itemScale } from "@/lib/motion";

const BOARD = [
  {
    name: "Malique",
    role: "President",
    img: "malique.jpeg",
    bio:
      "Malique is a junior from Trinidad and Tobago studying Mathematics and Government, interested in shaping government policy through quantitative modeling; he's currently in Malaysia and Thailand supporting the Rotary Club of Kelana Jaya.",
  },
  {
    name: "Maya H",
    role: "President",
    img: "mayah.jpeg",
    bio:
      "Maya is a '28 from Texas studying Government and Philosophy, currently taking classes on campus for Sophomore Summer.",
  },
  {
    name: "Mutong",
    role: "Interim President",
    img: "mutong.jpeg",
    bio:
      "Mutong is a '28 from Beijing, China studying Economics and Human-Centered Design, spending the summer at home with family, interning, and writing silly little songs.",
  },
  {
    name: "Ryan",
    role: "Interim President",
    img: "ryan.png",
    bio:
      "Ryan is a '29 from Los Angeles studying Biology and Global Health, currently interning at The Magic Factory and working with Habitat for Humanity.",
  },
  {
    name: "Maya R",
    role: "Director of Consulting",
    img: "mayar.jpg",
    bio:
      "Maya is from Boston, Massachusetts, studying Government with a minor in International Studies, focused on conflict resolution and peace-building as WAC's co-director of consulting and a War and Peace Fellow.",
  },
  {
    name: "Nate",
    role: "Director of Consulting",
    img: "nate.jpeg",
    bio:
      "Nate is from Los Angeles, California, majoring in Government modified with Philosophy and minoring in International Studies, serving as WAC's Co-Director of Consulting and a War and Peace Fellow.",
  },
  {
    name: "Phoom",
    role: "Treasurer",
    img: "phoom.jpeg",
    bio:
      "Phoom is a '28 studying Applied Mathematics and QSS, currently doing a data engineering internship in Bangkok, Thailand.",
  },
  {
    name: "Taanvi",
    role: "Senior Analyst",
    img: "taanvi.jpg",
    bio:
      "Taanvi is from Seattle studying Neuroscience and International Relations, currently at Dartmouth for Sophomore Summer.",
  },
  {
    name: "Isa",
    role: "Director of Education",
    img: "isa.png",
    bio:
      "Isa is a '29 from Westchester, NY, and one of WAC's Directors of Education, conducting fiscal policy research in Washington, D.C. this summer.",
  },
  {
    name: "Sophia",
    role: "Director of Education",
    img: "sophia.jpeg",
    bio:
      "Sophia is a junior from the Philadelphia suburbs studying foreign policy in the Government department, serving as WAC's Education co-chair and a War and Peace Fellow.",
  },
  {
    name: "Sarah",
    role: "Director of Events",
    img: "sarah.jpeg",
    bio:
      "Sarah is a '29 from Asheville, NC planning to study Geography, serving as WAC's Director of Events.",
  },
  {
    name: "Dainie",
    role: "Publicity and Communications",
    img: "dainie.jpeg",
    bio:
      "Dainie is from Griffith, Indiana studying Government, currently working at the Northwestern Legal Clinic on wrongful conviction cases.",
  },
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
              {member.img ? (
                <img
                  src={encodeURI(`/execs/${member.img}`)}
                  alt={member.name}
                  className="h-[120px] w-[120px] rounded-full object-cover"
                />
              ) : (
                <PlaceholderImage
                  label="Photo coming soon"
                  className="h-[120px] w-[120px] !rounded-full"
                />
              )}
              <span className="mt-5 rounded-full bg-[#E8FBF3] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1DB87E]">
                {member.role}
              </span>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-[#1A2E2A]">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-[450] text-[#7A9B97]">{member.bio}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
