"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import PlaceholderImage from "@/components/ui/placeholder-image";
import { containerVariants, itemUp, itemScale } from "@/lib/motion";

const WorldMap = dynamic(() => import("@/components/ui/world-map"), {
  ssr: false,
  loading: () => (
    <div className="aspect-[2/1] w-full animate-pulse rounded-2xl bg-white/60" />
  ),
});

function PartnerLogo({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <PlaceholderImage label={alt} className="h-14 w-32 shrink-0" />;
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt={alt}
      className="h-14 w-auto max-w-[150px] shrink-0 object-contain object-left"
      onError={() => setFailed(true)}
    />
  );
}

const PROJECTS = [
  {
    org: "Mercy Corps",
    logo: "/images/mercy-corps-logo.png",
    logoLabel: "mercy-corps-logo.png",
    title: "Human Trafficking in East Africa",
    location: "East Africa",
    description:
      "WAC partnered with Mercy Corps to research and analyze patterns of human trafficking across East Africa. Our student consultants developed evidence-based policy recommendations and actionable consulting strategies to strengthen Mercy Corps' intervention programs in the region.",
    tags: ["Human Rights", "Policy Research", "East Africa"],
  },
  {
    org: "Diabetes Association of Trinidad and Tobago",
    logo: "/images/datt-logo.png",
    logoLabel: "datt-logo.png",
    title: "Diabetes Education Initiative",
    location: "Trinidad & Tobago",
    description:
      "In partnership with the Diabetes Association of Trinidad and Tobago, WAC designed a targeted consulting project to expand diabetes education and awareness. Our team built strategic recommendations to improve community outreach and long-term disease management across the country.",
    tags: ["Public Health", "Education", "Caribbean"],
  },
];

export default function PastWorkSection() {
  return (
    <section id="past-work" className="bg-[#E8FBF3] px-6 py-28 md:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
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
            Our Impact
          </motion.p>
          <motion.h2
            variants={itemUp}
            className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.035em] text-[#1A2E2A] md:text-5xl"
          >
            We&apos;ve worked across the globe
          </motion.h2>
          <motion.p
            variants={itemUp}
            className="mx-auto mt-5 max-w-2xl text-lg font-[450] leading-relaxed text-[#3D5450]"
          >
            Our student consultants have partnered with organizations addressing
            pressing issues in East Africa and the Caribbean.
          </motion.p>
        </motion.div>

        {/* World map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14"
        >
          <WorldMap
            lineColor="#1DB87E"
            dots={[
              {
                start: { lat: 43.7022, lng: -72.2896, label: "Dartmouth College" },
                end: { lat: -1.2921, lng: 36.8219, label: "East Africa (Nairobi)" },
              },
              {
                start: { lat: 43.7022, lng: -72.2896, label: "Dartmouth College" },
                end: { lat: 10.6549, lng: -61.5019, label: "Trinidad and Tobago" },
              },
            ]}
          />
        </motion.div>

        {/* Projects */}
        <motion.h3
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 text-center text-3xl font-bold tracking-[-0.03em] text-[#1A2E2A]"
        >
          Our Projects
        </motion.h3>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid gap-8 md:grid-cols-2"
        >
          {PROJECTS.map((project) => (
            <motion.article
              key={project.title}
              variants={itemScale}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-2xl border border-[#D0EEEA] bg-white p-8 pl-10 shadow-lg"
            >
              <span className="absolute left-0 top-0 h-full w-1 bg-[#1DB87E]" />

              <div className="flex flex-wrap items-center gap-4">
                <PartnerLogo src={project.logo} alt={project.org} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A9B97]">
                  {project.org}
                </span>
              </div>

              <h4 className="mt-6 text-2xl font-bold leading-snug tracking-[-0.02em] text-[#1A2E2A]">
                {project.title}
              </h4>

              <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[#5BB8C4]">
                <MapPin size={15} strokeWidth={1.8} />
                {project.location}
              </p>

              <p className="mt-4 font-[450] leading-relaxed text-[#3D5450]">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#E8FBF3] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#158F5F]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
