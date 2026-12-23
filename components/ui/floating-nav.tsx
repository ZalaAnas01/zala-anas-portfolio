"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";

import { navItems } from "@/data";
import { cn } from "@/lib/utils";

type FloatingNavProps = {
  navItems: typeof navItems;
  className?: string;
};

export const FloatingNav = ({ navItems, className }: FloatingNavProps) => {
  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollY, "change", (current) => {
    if (typeof current !== "number") return;
    if (current < 60) {
      setVisible(true);
    } else if (current > lastScrollY.current + 6) {
      setVisible(false);
    } else if (current < lastScrollY.current - 6) {
      setVisible(true);
    }
    lastScrollY.current = current;
  });

  return (
    <AnimatePresence mode="wait">
      <motion.nav
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "no-print fixed inset-x-0 top-5 z-[5000] mx-auto flex max-w-[94vw] items-center justify-center gap-3 overflow-x-auto rounded-2xl border border-white/[0.18] bg-black-100/85 px-4 py-3 shadow-[0px_4px_18px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:top-6 sm:max-w-fit sm:gap-5 sm:px-6 sm:py-3.5",
          className
        )}
        aria-label="Primary navigation"
      >
        {navItems.map((navItem) => (
          <Link
            key={navItem.name}
            href={navItem.link}
            className="whitespace-nowrap text-xs font-medium text-neutral-200 transition hover:text-purple sm:text-sm"
          >
            {navItem.name}
          </Link>
        ))}
      </motion.nav>
    </AnimatePresence>
  );
};
