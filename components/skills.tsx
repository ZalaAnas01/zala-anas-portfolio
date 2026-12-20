import {
  FaCode,
  FaCompass,
  FaMicrochip,
  FaScrewdriverWrench,
} from "react-icons/fa6";

import { skillCategories } from "@/data";

const CATEGORY_ICONS = {
  interests: FaCompass,
  development: FaCode,
  hardware: FaMicrochip,
  tools: FaScrewdriverWrench,
} as const;

export const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <h2 className="heading">
        Technical <span className="text-purple">skills &amp; toolkit</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-white-200 md:text-base">
        Core languages, frameworks, ESP32 hardware components, and engineering
        tools I use to ship projects.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillCategories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id];
          return (
            <div
              key={category.id}
              className="relative overflow-hidden rounded-3xl border border-white/[0.1] p-6 transition hover:border-purple/35 md:p-8"
              style={{
                background:
                  "linear-gradient(120deg, rgba(4,7,29,0.98) 0%, rgba(12,14,35,0.98) 100%)",
              }}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${category.accent} blur-3xl`}
              />

              <div className="relative z-10 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-purple/30 bg-[#101536] text-purple">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white md:text-xl">
                    {category.title}
                  </h3>
                  <p className="text-xs text-white-200 md:text-sm">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/[0.09] bg-[#10132e]/85 px-3 py-1.5 text-xs font-medium text-white-100 transition hover:border-purple/40 hover:text-white md:text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
