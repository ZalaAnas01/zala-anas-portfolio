"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { MagicButton } from "@/components/ui/magic-button";

export const Approach = () => {
  return (
    <section id="approach" className="w-full py-20">
      <h2 className="heading">
        My engineering <span className="text-purple">approach</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-white-200 md:text-base">
        Hover or tap a phase to see how I turn ideas into dependable software
        and hardware.
      </p>

      <div className="my-16 flex flex-col items-center justify-center gap-6 lg:flex-row">
        <Card
          title="Architecture & Planning"
          icon={<MagicButton title="Phase 1" asChild />}
          description="Map out user workflows, database schemas, REST endpoints, and circuit pinouts (GPIO, pull-ups, fail-safe alarms) before building."
        >
          <CanvasRevealEffect
            animationSpeed={5.1}
            containerClassName="bg-emerald-900"
          />
        </Card>

        <Card
          title="Full-Stack & Firmware Build"
          icon={<MagicButton title="Phase 2" asChild />}
          description="Develop responsive React and Three.js interfaces, secured Express/MongoDB APIs, and non-blocking ESP32 C/C++ firmware with live monitoring."
        >
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-black"
            colors={[
              [236, 72, 153],
              [232, 121, 249],
            ]}
            dotSize={2}
          />
        </Card>

        <Card
          title="Verification & Deployment"
          icon={<MagicButton title="Phase 3" asChild />}
          description="Verify hardware relays, GPIO states, live polling sync, and role-based API security — then deploy cleanly to Vercel and embedded flash."
        >
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-sky-600"
            colors={[[125, 211, 252]]}
          />
        </Card>
      </div>
    </section>
  );
};

type CardProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
};

const Card = ({ title, description, icon, children }: CardProps) => {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const active = hovered || pinned;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={active}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHovered(false);
      }}
      onFocus={() => setHovered(true)}
      onBlur={() => {
        setHovered(false);
        setPinned(false);
      }}
      onClick={() => setPinned((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setPinned((prev) => !prev);
        }
      }}
      className="group/canvas-card relative mx-auto flex min-h-[20rem] w-full max-w-sm cursor-pointer items-center justify-center overflow-hidden rounded-3xl border border-white/[0.16] bg-[#04071d] p-6 outline-none transition focus-visible:ring-2 focus-visible:ring-purple lg:h-[30rem]"
    >
      <Icon className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-white/50" />
      <Icon className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 text-white/50" />
      <Icon className="pointer-events-none absolute right-3 top-3 h-5 w-5 text-white/50" />
      <Icon className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 text-white/50" />

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 h-full w-full"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 flex flex-col items-center text-center">
        <div
          className={`pointer-events-none transition duration-200 ${
            active
              ? "absolute -translate-y-4 opacity-0"
              : "relative translate-y-0 opacity-100"
          }`}
        >
          {icon}
        </div>

        <h3
          className={`relative z-10 text-2xl font-bold text-white transition duration-200 sm:text-3xl ${
            active
              ? "translate-y-0 opacity-100"
              : "pointer-events-none h-0 translate-y-2 overflow-hidden opacity-0"
          }`}
        >
          {title}
        </h3>

        <p
          className={`relative z-10 mt-4 text-sm font-medium leading-relaxed text-blue-100 transition duration-200 ${
            active
              ? "translate-y-0 opacity-100"
              : "pointer-events-none h-0 translate-y-2 overflow-hidden opacity-0"
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
};

export const Icon = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};
