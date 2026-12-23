import Link from "next/link";
import {
  FaDownload,
  FaGithub,
  FaGraduationCap,
  FaLocationArrow,
  FaLocationDot,
  FaPhone,
  FaEnvelope,
  FaFileLines,
} from "react-icons/fa6";

import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { MagicButton } from "@/components/ui/magic-button";
import { links } from "@/config";
import { education, resumeMetrics } from "@/data";

export const Hero = () => {
  return (
    <section id="top" className="no-print pb-16 pt-28 md:pt-36">
      <div>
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

      <div className="pointer-events-none absolute left-0 top-0 flex h-screen w-full items-center justify-center bg-black-100 bg-grid-white/[0.03]">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black-100 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      <div className="relative z-10 my-12 flex justify-center md:my-16">
        <div className="flex max-w-[92vw] flex-col items-center justify-center md:max-w-3xl lg:max-w-[68vw]">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-black-200/80 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-blue-100 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Open to Internships &bull; Full-Stack, 3D Web &amp; IoT</span>
          </div>

          <h2 className="text-center text-sm font-semibold uppercase tracking-[0.22em] text-purple/90 md:text-base">
            {links.ownerName}
          </h2>

          <TextGenerateEffect
            className="text-center text-[34px] leading-tight sm:text-5xl lg:text-6xl"
            words="Full-Stack, 3D Web & IoT Engineering Portfolio"
          />

          <p className="mt-2 max-w-2xl text-center text-sm text-white-200 md:text-lg lg:text-xl">
            {links.role}. Building interactive 3D chemistry simulations,
            AI-assisted TypeScript e-commerce platforms, and fail-safe ESP32 IoT
            systems.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs text-white-100 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0c102b]/80 px-3 py-1.5">
              <FaLocationDot className="text-purple" />
              {links.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0c102b]/80 px-3 py-1.5">
              <FaGraduationCap className="text-sky-300" />
              GP Palanpur &bull; {education.cgpa}
            </span>
            <a
              href={`mailto:${links.ownerEmail}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0c102b]/80 px-3 py-1.5 transition hover:border-purple/50 hover:text-white"
            >
              <FaEnvelope className="text-purple" />
              {links.ownerEmail}
            </a>
            <a
              href={links.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0c102b]/80 px-3 py-1.5 transition hover:border-purple/50 hover:text-white"
            >
              <FaPhone className="text-emerald-300" />
              +91 {links.phone}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="#projects">
              <MagicButton
                title="View Projects"
                icon={<FaLocationArrow />}
                position="right"
                asChild
              />
            </Link>

            <a
              href={links.resumePdf}
              download="Zala_Anas_Resume.pdf"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.18] bg-[#10132e]/90 px-6 text-sm font-medium text-white backdrop-blur-md transition hover:border-purple/60 hover:bg-[#161a3b]"
            >
              <FaDownload className="text-purple" />
              Download Resume (PDF)
            </a>

            <Link
              href="#resume"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-transparent px-5 text-sm font-medium text-white-200 transition hover:border-white/[0.25] hover:text-white"
            >
              <FaFileLines />
              Read Resume
            </Link>

            <Link
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-transparent px-5 text-sm font-medium text-white-200 transition hover:border-white/[0.25] hover:text-white"
            >
              <FaGithub className="text-base" />
              {links.githubHandle}
            </Link>
          </div>

          <div className="mt-10 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {resumeMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/[0.1] bg-[#080b20]/80 px-4 py-3 text-center backdrop-blur-md"
              >
                <div className="text-lg font-bold text-white md:text-xl">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-[11px] uppercase tracking-wider text-white-100/80">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
