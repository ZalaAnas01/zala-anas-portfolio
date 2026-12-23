"use client";

import { useEffect, useRef, useState } from "react";
import { FaCodeBranch } from "react-icons/fa6";

import { cn } from "@/lib/utils";

export type MovingCardItem = {
  quote: string;
  name: string;
  title: string;
};

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: readonly MovingCardItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const initializedRef = useRef(false);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (initializedRef.current) return;
    if (!containerRef.current || !scrollerRef.current) return;

    const scrollerContent = Array.from(scrollerRef.current.children);
    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true) as HTMLElement;
      duplicatedItem.setAttribute("aria-hidden", "true");
      scrollerRef.current?.appendChild(duplicatedItem);
    });

    containerRef.current.style.setProperty(
      "--animation-direction",
      direction === "left" ? "forwards" : "reverse"
    );
    const duration =
      speed === "fast" ? "24s" : speed === "normal" ? "45s" : "75s";
    containerRef.current.style.setProperty("--animation-duration", duration);

    initializedRef.current = true;
    setStart(true);
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 w-full max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-6 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
          <li
            className="relative w-[82vw] max-w-[460px] flex-shrink-0 rounded-2xl border border-white/[0.12] p-6 md:p-8"
            style={{
              background:
                "linear-gradient(135deg, rgba(8,12,38,0.95) 0%, rgba(16,20,48,0.9) 100%)",
            }}
            key={`${item.name}-${idx}`}
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <p className="text-sm font-normal leading-relaxed text-white-100 md:text-base">
                {item.quote}
              </p>

              <div className="flex items-center gap-3 border-t border-white/[0.08] pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple/30 bg-purple/10 text-purple">
                  <FaCodeBranch />
                </div>

                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white md:text-base">
                    {item.name}
                  </span>
                  <span className="text-xs font-normal text-white-200">
                    {item.title}
                  </span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
