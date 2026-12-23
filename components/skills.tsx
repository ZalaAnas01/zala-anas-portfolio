"use client";

import { useState } from "react";
import {
  FaCode,
  FaCompassDrafting,
  FaDatabase,
  FaLayerGroup,
  FaMicrochip,
} from "react-icons/fa6";

import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { engineeringHighlights, skillGroups } from "@/data";
import { cn } from "@/lib/utils";

const GROUP_ICONS: Record<string, React.ReactNode> = {
  interests: <FaCompassDrafting />,
  languages: <FaCode />,
  frameworks: <FaLayerGroup />,
  iot: <FaMicrochip />,
  tools: <FaDatabase />,
};

export const Skills = () => {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleGroups =
    selectedId === "all"
      ? skillGroups
      : skillGroups.filter((g) => g.id === selectedId);

  return (
    <section id="skills" className="no-print py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple">
          Resume Capabilities
        </p>
        <h1 className="heading mt-2">
          Technical <span className="text-purple">skills</span>
        </h1>
        <p className="mt-3 text-sm text-white-200 md:text-base">
          Full stack across languages, frameworks, 3D WebGL, databases, and
          ESP32 embedded hardware — matching every entry on my resume.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedId("all")}
          className={cn(
            "rounded-full border px-4 py-1.5 text-xs font-medium transition sm:text-sm",
            selectedId === "all"
              ? "border-purple bg-purple text-[#06091f]"
              : "border-white/[0.14] bg-[#0b1029] text-white-100 hover:border-purple/50 hover:text-white"
          )}
        >
          All Skills
        </button>
        {skillGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setSelectedId(group.id)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition sm:text-sm",
              selectedId === group.id
                ? "border-purple bg-purple text-[#06091f]"
                : "border-white/[0.14] bg-[#0b1029] text-white-100 hover:border-purple/50 hover:text-white"
            )}
          >
            {group.shortLabel}
          </button>
        ))}
      </div>

      <div
        className={cn(
          "mt-10 grid grid-cols-1 gap-5 md:grid-cols-2",
          selectedId === "all" ? "lg:grid-cols-3" : "mx-auto max-w-3xl md:grid-cols-1"
        )}
      >
        {visibleGroups.map((group) => (
          <div
            key={group.id}
            className={cn(
              "rounded-3xl border border-white/[0.1] p-6 transition hover:border-purple/35",
              group.id === "frameworks" && selectedId === "all" && "md:col-span-2 lg:col-span-2",
              group.id === "iot" && selectedId === "all" && "lg:col-span-1"
            )}
            style={{
              background:
                "linear-gradient(135deg, rgba(6,10,34,0.92) 0%, rgba(14,18,46,0.85) 100%)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl border text-base",
                  group.accent
                )}
              >
                {GROUP_ICONS[group.id]}
              </div>
              <div>
                <h2 className="text-base font-bold text-white md:text-lg">
                  {group.label}
                </h2>
                <p className="text-xs text-white-200">
                  {group.items.length} items
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/[0.1] bg-[#0f1538] px-3 py-1.5 text-xs font-medium text-white-100 md:text-[13px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.22em] text-blue-100/80">
          Verified Project &amp; Achievement Highlights
        </p>
        <div className="flex flex-col items-center">
          <InfiniteMovingCards
            items={engineeringHighlights}
            direction="right"
            speed="slow"
          />
        </div>
      </div>
    </section>
  );
};
