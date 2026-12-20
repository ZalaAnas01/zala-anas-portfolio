"use client";
import { motion } from "framer-motion";
import React, { useState } from "react";

import { cn } from "@/lib/utils";

export const PinContainer = ({
  children,
  title,
  className,
  containerClassName,
  onClick,
}: {
  children: React.ReactNode;
  title?: string;
  className?: string;
  containerClassName?: string;
  onClick?: () => void;
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={cn(
        "group/pin relative z-20 flex w-full cursor-pointer flex-col",
        containerClassName
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <div
        style={{ perspective: "1000px" }}
        className="relative flex w-full items-center justify-center"
      >
        <div
          style={{
            transform: hovered
              ? "rotateX(16deg) scale(0.96)"
              : "rotateX(0deg) scale(1)",
            background:
              "linear-gradient(125deg, rgba(10,13,38,0.98) 0%, rgba(16,20,52,0.98) 100%)",
          }}
          className="relative flex w-full flex-col overflow-hidden rounded-3xl border border-white/[0.12] p-5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition duration-500 group-hover/pin:border-purple/40"
        >
          <div className={cn("relative z-20 flex h-full flex-col", className)}>
            {children}
          </div>
        </div>
      </div>

      {title && <PinPerspective title={title} active={hovered} />}
    </div>
  );
};

export const PinPerspective = ({
  title,
  active,
}: {
  title?: string;
  active: boolean;
}) => {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 -top-4 z-30 flex justify-center transition-all duration-300",
        active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      )}
    >
      <div className="relative flex items-center space-x-2 rounded-full border border-purple/40 bg-[#0b0e26]/95 px-4 py-1 shadow-lg backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        <span className="text-xs font-semibold text-white">{title}</span>
        <span className="absolute -bottom-px inset-x-3 h-px bg-gradient-to-r from-cyan-400/0 via-purple to-cyan-400/0" />
      </div>
      <motion.div
        initial={false}
        animate={{ opacity: active ? 0.65 : 0 }}
        className="absolute top-6 h-10 w-px bg-gradient-to-b from-purple to-transparent"
      />
    </div>
  );
};
