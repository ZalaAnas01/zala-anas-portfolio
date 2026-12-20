import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { highlightCards, platformStrip } from "@/data";
import { TechIcon } from "./tech-icon";

export const Highlights = () => {
  return (
    <section id="highlights" className="py-20">
      <h2 className="heading">
        Engineering <span className="text-purple">highlights &amp; milestones</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-white-200 md:text-base">
        Key metrics, hardware safeguards, awards, and certifications from my
        projects and training.
      </p>

      <div className="mt-10 flex flex-col items-center">
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-md antialiased">
          <InfiniteMovingCards
            items={highlightCards}
            direction="left"
            speed="slow"
          />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {platformStrip.map((item) => (
            <div
              key={item.key}
              className="flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#070a24]/80 px-4 py-2 text-sm font-medium text-white-100 transition hover:border-purple/40 hover:text-white"
            >
              <TechIcon name={item.key} className="h-4 w-4" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
