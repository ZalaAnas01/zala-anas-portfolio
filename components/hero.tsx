import Link from "next/link";
import { FaGithub, FaLocationArrow } from "react-icons/fa6";

import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { MagicButton } from "@/components/ui/magic-button";
import { links } from "@/config";
import { heroStats } from "@/data";

export const Hero = () => {
  return (
    <section className="relative pb-20 pt-32 sm:pt-36">
      <div aria-hidden="true">
        <Spotlight
          className="-left-10 -top-40 h-screen md:-left-32 md:-top-20"
          fill="white"
        />
        <Spotlight
          className="left-full top-10 h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 flex h-screen w-full items-center justify-center bg-black-100 bg-grid-white/[0.03]"
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black-100 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      <div className="relative z-10 my-14 flex justify-center sm:my-20">
        <div className="flex max-w-[92vw] flex-col items-center justify-center md:max-w-3xl lg:max-w-[64vw]">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-[#0b0e26]/80 px-4 py-1.5 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-blue-100 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Diploma IT Student • Full-Stack, 3D Web &amp; IoT
          </span>

          <TextGenerateEffect
            className="text-center text-[34px] leading-tight sm:text-5xl lg:text-6xl"
            words="Building Interactive 3D Web & Reliable IoT Systems"
          />

          <p className="mb-8 mt-2 max-w-2xl text-center text-sm leading-relaxed text-white-200 md:text-lg lg:text-xl">
            Hi, I&apos;m <span className="font-semibold text-white">{links.ownerName}</span> — an aspiring Technology &amp; IoT Developer based in{" "}
            <span className="text-white-100">Palanpur, Gujarat, India</span>.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Link href="#projects">
              <MagicButton
                title="Explore my projects"
                icon={<FaLocationArrow />}
                position="right"
                asChild
              />
            </Link>

            <Link
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/[0.16] bg-[#0b0e26]/70 px-7 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-purple/50 hover:text-purple sm:w-auto"
            >
              <FaGithub className="h-4 w-4" />
              GitHub Profile
            </Link>
          </div>

          <div className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center rounded-2xl border border-white/[0.08] bg-[#070a24]/70 px-4 py-4 backdrop-blur-md"
              >
                <span className="text-2xl font-bold text-purple sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-center text-xs text-white-200">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
