"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FaArrowUpRightFromSquare,
  FaExpand,
  FaGithub,
} from "react-icons/fa6";

import { projects, type ProjectItem } from "@/data";

import { ProjectDetailsModal } from "./project-details-modal";
import { PinContainer } from "./ui/3d-pin";

export const RecentProjects = () => {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="no-print py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple">
          Academic &amp; GitHub Projects &bull; @ZalaAnas01
        </p>
        <h1 className="heading mt-2">
          Featured <span className="text-purple">projects</span>
        </h1>
        <p className="mt-3 text-sm text-white-200 md:text-base">
          Hover the project preview for the 3D pin badge, open repositories
          directly, or click Specs to inspect full architecture, language
          ratios, and GPIO pinouts.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.12] bg-[#060920] p-4 shadow-[0_12px_30px_rgb(0_0_0/0.4)] transition hover:border-purple/40"
          >
            {/* Interactive 3D Pin hover preview (separated from action buttons so buttons never dodge clicks) */}
            <div className="flex h-[21rem] w-full items-center justify-center sm:h-[22rem]">
              <PinContainer
                title={project.linkLabel}
                href={project.link}
                className="w-[78vw] max-w-[330px] sm:w-[320px] lg:w-[290px] xl:w-[335px]"
              >
                <div className="relative mb-3.5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#13162d]">
                  <Image
                    fill
                    src={project.img}
                    alt={project.title}
                    className="object-cover object-center transition duration-500 group-hover/pin:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full border border-white/[0.16] bg-black/75 px-2.5 py-0.5 text-[10px] font-medium text-blue-100 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                <h2 className="line-clamp-1 text-base font-bold text-white lg:text-lg">
                  {project.title}
                </h2>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white-200 sm:text-sm">
                  {project.des}
                </p>

                <div className="mt-3 flex h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  {project.languages.map((lang) => (
                    <div
                      key={lang.name}
                      style={{
                        width: `${Math.max(lang.pct, 2)}%`,
                        backgroundColor: lang.color,
                      }}
                      title={`${lang.name}: ${lang.pct}%`}
                    />
                  ))}
                </div>
                <p className="mt-1.5 line-clamp-1 text-[11px] text-white-100/75">
                  {project.languages[0].name} ({project.languages[0].pct}%)
                </p>
              </PinContainer>
            </div>

            {/* Stationary action footer — always reliably clickable */}
            <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5">
              <div className="flex items-center">
                {project.iconLists.map((icon, i) => (
                  <div
                    key={`${project.id}-${icon}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.2] bg-black"
                    style={{
                      transform: `translateX(-${i * 7}px)`,
                    }}
                  >
                    <Image
                      height={32}
                      width={32}
                      src={icon}
                      alt=""
                      className="p-1.5"
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-purple/40 bg-purple/10 px-3 py-1.5 text-xs font-medium text-purple transition hover:bg-purple hover:text-[#06091f]"
                >
                  <FaExpand className="text-[10px]" />
                  Specs
                </button>
                <Link
                  href={project.sourceCode}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${project.shortTitle} GitHub repository`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.14] bg-[#0e1330] text-white-100 transition hover:border-purple/60 hover:text-white"
                >
                  <FaGithub />
                </Link>
                {project.liveUrl && (
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.shortTitle} live demo`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.14] bg-[#0e1330] text-sky-300 transition hover:border-sky-400/60 hover:text-white"
                  >
                    <FaArrowUpRightFromSquare className="text-xs" />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectDetailsModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
