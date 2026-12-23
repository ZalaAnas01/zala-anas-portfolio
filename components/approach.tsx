"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { MagicButton } from "@/components/ui/magic-button";
import { approachPhases } from "@/data";

export const Approach = () => {
  return (
    <section className="no-print w-full py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple">
          How I Build
        </p>
        <h1 className="heading mt-2">
          My engineering <span className="text-purple">approach</span>
        </h1>
      </div>

      <div className="my-14 flex flex-col items-center justify-center gap-6 lg:flex-row">
        {approachPhases.map((item) => (
          <Card
            key={item.phase}
            title={item.title}
            icon={<MagicButton title={item.phase} asChild />}
            description={item.description}
          >
            <CanvasRevealEffect
              animationSpeed={item.animationSpeed}
              containerClassName={item.containerClassName}
              colors={item.colors}
              dotSize={item.dotSize}
            />
          </Card>
        ))}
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

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group/canvas-card relative mx-auto flex h-[24rem] w-full max-w-sm items-center justify-center overflow-hidden rounded-3xl border border-white/[0.16] bg-[#060a22] p-6 lg:h-[30rem]"
    >
      <AnimatePresence>
        {hovered && (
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

      <div className="relative z-20 px-2 text-center">
        <div className="absolute left-[50%] top-[50%] mx-auto flex w-full -translate-x-[50%] -translate-y-[50%] items-center justify-center text-center transition duration-200 group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0">
          {icon}
        </div>

        <h2 className="relative z-10 mt-4 text-2xl font-bold text-white opacity-0 transition duration-200 group-hover/canvas-card:-translate-y-2 group-hover/canvas-card:opacity-100 md:text-3xl">
          {title}
        </h2>

        <p className="relative z-10 mt-4 text-sm font-medium leading-relaxed text-[#e4ecff] opacity-0 transition duration-200 group-hover/canvas-card:-translate-y-2 group-hover/canvas-card:opacity-100">
          {description}
        </p>
      </div>
    </div>
  );
};
