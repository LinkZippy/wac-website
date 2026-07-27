"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { Menu, X, Home, Info, Briefcase, Users, Mail } from "lucide-react";
import CircularText from "@/components/reactbits/CircularText";
import LogoMark from "@/components/ui/logo-mark";
import { FloatingNav } from "@/components/ui/floating-navbar";

const NAV_LINKS = [
  { label: "About", href: "#who-we-are" },
  { label: "Our Work", href: "#past-work" },
  { label: "The Board", href: "#meet-the-board" },
  { label: "Contact", href: "#contact" },
];

const GET_INVOLVED_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScfHdHLJKk6sZw99xUJW9l-lMJ0DoTgersfxdqGT37z-t0HrQ/viewform?usp=header";

const FLOATING_ITEMS = [
  { name: "Home", link: "#hero", icon: <Home className="h-4 w-4" /> },
  { name: "About", link: "#who-we-are", icon: <Info className="h-4 w-4" /> },
  {
    name: "Our Work",
    link: "#past-work",
    icon: <Briefcase className="h-4 w-4" />,
  },
  {
    name: "The Board",
    link: "#meet-the-board",
    icon: <Users className="h-4 w-4" />,
  },
  { name: "Contact", link: "#contact", icon: <Mail className="h-4 w-4" /> },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const { scrollYProgress } = useScroll();

  // Hand off to the floating pill once the page has scrolled away from the top.
  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") setAtTop(current < 0.05);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: atTop ? 0 : -110, opacity: atTop ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 ${
          atTop ? "" : "pointer-events-none"
        }`}
      >
        <nav className="relative flex items-center px-6 py-3 md:px-8 md:py-4">
          {/* Logo + orbiting circular text — stays pinned left */}
          <a
            href="#hero"
            aria-label="World Affairs Council — back to top"
            className="relative z-10 flex shrink-0 items-center"
          >
            <span className="relative flex h-[72px] w-[72px] items-center justify-center">
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <CircularText
                  text="WORLD AFFAIRS COUNCIL * DARTMOUTH * "
                  spinDuration={25}
                  onHover="speedUp"
                  className="pointer-events-auto !h-[72px] !w-[72px] !text-[7px]"
                />
              </span>
              <LogoMark size={34} className="relative z-10" />
            </span>
          </a>

          {/* Centered oval */}
          <div className="pointer-events-none absolute inset-x-0 hidden justify-center md:flex">
            <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#D0EEEA] bg-white/85 px-2.5 py-1.5 shadow-sm shadow-[#1A2E2A]/5 backdrop-blur-md">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-5 py-2 text-[14px] font-semibold tracking-tight text-[#3D5450] transition-colors hover:bg-[#E8FBF3] hover:text-[#158F5F]"
                >
                  {link.label}
                </a>
              ))}

              <span className="mx-1 h-5 w-px bg-[#D0EEEA]" />

              <a
                href={GET_INVOLVED_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#1DB87E] px-5 py-2 text-[14px] font-semibold tracking-tight text-white transition-all hover:bg-[#158F5F] hover:shadow-md hover:shadow-[#1DB87E]/25"
              >
                Get Involved
              </a>
            </div>
          </div>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="relative z-10 ml-auto rounded-lg p-2 text-[#1A2E2A] transition-colors hover:bg-[#E8FBF3] md:hidden"
          >
            <Menu size={26} />
          </button>
        </nav>
      </motion.header>

      {/* Floating pill — slides in when scrolling back up */}
      <FloatingNav
        navItems={FLOATING_ITEMS}
        cta={{ name: "Get Involved", link: GET_INVOLVED_URL }}
      />

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[6000] flex flex-col bg-white md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <LogoMark size={40} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-2 text-[#1A2E2A] transition-colors hover:bg-[#E8FBF3]"
              >
                <X size={26} />
              </button>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.4 }}
                  className="text-2xl font-bold tracking-tight text-[#1A2E2A]"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={GET_INVOLVED_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="rounded-full bg-[#1DB87E] px-8 py-3.5 text-base font-semibold tracking-tight text-white shadow-md"
              >
                Get Involved
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
