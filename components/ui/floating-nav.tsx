"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";

import type { navItems as defaultNavItems } from "@/data";
import { cn } from "@/lib/utils";

type FloatingNavProps = {
  navItems: typeof defaultNavItems;
  className?: string;
};

export const FloatingNav = ({ navItems, className }: FloatingNavProps) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const lastScrollRef = useRef(0);

  useMotionValueEvent(scrollY, "change", (current) => {
    if (typeof current !== "number") return;
    const prev = lastScrollRef.current;
    if (current < 60) {
      setVisible(true);
    } else if (current > prev + 4) {
      setVisible(false);
    } else if (current < prev - 4) {
      setVisible(true);
    }
    lastScrollRef.current = current;
  });

  return (
    <AnimatePresence mode="wait">
      <motion.nav
        aria-label="Primary navigation"
        initial={{ opacity: 1, y: -100 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.22 }}
        className={cn(
          "fixed inset-x-0 top-6 z-[5000] mx-auto flex max-w-[92vw] items-center justify-center gap-3 rounded-2xl border border-white/[0.18] bg-black-100/80 px-4 py-3.5 shadow-[0px_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:top-8 sm:max-w-fit sm:gap-6 sm:px-6",
          className
        )}
      >
        {navItems.map((navItem) => (
          <Link
            key={navItem.link}
            href={navItem.link}
            className="whitespace-nowrap text-xs font-medium text-neutral-200 transition-colors hover:text-purple sm:text-sm"
          >
            {navItem.name}
          </Link>
        ))}
      </motion.nav>
    </AnimatePresence>
  );
};
