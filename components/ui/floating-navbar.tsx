"use client";

import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { cn } from "@/lib/utils";
import LogoMark from "@/components/ui/logo-mark";

export const FloatingNav = ({
  navItems,
  cta,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  cta?: { name: string; link: string };
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current !== "number") return;
    const previous = scrollYProgress.getPrevious() ?? 0;
    const direction = current - previous;

    if (current < 0.05) {
      // Near the top the full navbar is showing, so stay out of the way.
      setVisible(false);
    } else {
      setVisible(direction < 0);
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 1, y: -100 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-5 z-[5000] mx-auto flex max-w-fit items-center justify-center",
          !visible && "pointer-events-none",
          className
        )}
      >
        <div className="flex items-center justify-center gap-2 rounded-full border border-[#D0EEEA] bg-white/85 px-2 py-1.5 shadow-lg shadow-[#1A2E2A]/10 backdrop-blur-md">
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-1.5 mr-0.5 flex items-center"
          >
            <LogoMark size={22} />
          </a>

          <div className="h-5 w-px bg-[#D0EEEA]" />

          <div className="flex items-center gap-1">
            {navItems.map((navItem, idx: number) => (
              <a
                key={`link-${idx}`}
                href={navItem.link}
                className="relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-[#3D5450] transition-colors hover:bg-[#E8FBF3] hover:text-[#158F5F]"
              >
                <span className="block sm:hidden">{navItem.icon}</span>
                <span className="hidden sm:block">{navItem.name}</span>
              </a>
            ))}
          </div>

          {cta && (
            <>
              <div className="h-5 w-px bg-[#D0EEEA]" />
              <a
                href={cta.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative rounded-full bg-[#1DB87E] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[#158F5F] hover:shadow-lg hover:shadow-[#1DB87E]/25"
              >
                <span>{cta.name}</span>
              </a>
            </>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FloatingNav;
