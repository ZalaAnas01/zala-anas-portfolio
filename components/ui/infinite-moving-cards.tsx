"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type MovingCardItem = {
  quote: string;
  name: string;
  title: string;
  tag: string;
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
  const [start, setStart] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const scroller = scrollerRef.current;
    if (!container || !scroller) return;

    if (scroller.dataset.cloned !== "true") {
      const scrollerContent = Array.from(scroller.children);
      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true) as HTMLElement;
        duplicatedItem.setAttribute("aria-hidden", "true");
        scroller.appendChild(duplicatedItem);
      });
      scroller.dataset.cloned = "true";
    }

    container.style.setProperty(
      "--animation-direction",
      direction === "left" ? "forwards" : "reverse"
    );

    const duration =
      speed === "fast" ? "25s" : speed === "normal" ? "45s" : "75s";
    container.style.setProperty("--animation-duration", duration);

    setStart(true);
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 w-full max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-6 py-4 md:gap-8",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
          <li
            className="relative flex w-[85vw] max-w-[540px] flex-shrink-0 flex-col justify-between rounded-2xl border border-white/[0.12] p-6 md:p-8"
            style={{
              background:
                "linear-gradient(110deg, rgba(4,7,29,0.96) 0%, rgba(15,18,45,0.96) 100%)",
            }}
            key={`${item.name}-${idx}`}
          >
            <div>
              <span className="inline-flex items-center rounded-full border border-purple/30 bg-purple/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-purple">
                {item.tag}
              </span>
              <p className="mt-4 text-sm leading-relaxed text-white-100 md:text-base">
                {item.quote}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple/25 bg-[#13162d] text-sm font-bold text-purple">
                {item.name.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-white">
                  {item.name}
                </span>
                <span className="text-xs text-white-200 md:text-sm">
                  {item.title}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
