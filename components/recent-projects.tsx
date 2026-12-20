"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaAward, FaGithub, FaLocationArrow } from "react-icons/fa6";

import { projects, type ProjectItem } from "@/data";
import { TechIcon, getTechLabel } from "./tech-icon";
import { ProjectModal } from "./project-modal";
import { PinContainer } from "./ui/3d-pin";

export const RecentProjects = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section id="projects" className="py-20">
      <h2 className="heading">
        Featured <span className="text-purple">projects &amp; innovations</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-white-200 md:text-base">
        Click any card to explore architecture details, hardware pinouts, and
        engineering outcomes.
      </p>

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <PinContainer
            key={project.id}
            title={`Inspect ${project.shortTitle}`}
            onClick={() => setSelectedProject(project)}
            className="h-full"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#13162d]">
              <Image
                src={project.img}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover/pin:scale-105"
              />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#04071d]/85 px-3 py-1 text-[11px] font-medium text-purple backdrop-blur-md">
                {!project.sourceCode && <FaAward className="h-3 w-3" />}
                {project.badge}
              </span>
            </div>

            <div className="mt-5 flex flex-1 flex-col">
              <h3 className="text-lg font-bold text-white md:text-xl">
                {project.title}
              </h3>

              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white-200">
                {project.des}
              </p>

              <div className="mb-5 mt-4 grid grid-cols-2 gap-2">
                {project.metrics.slice(0, 2).map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-2"
                  >
                    <div className="text-xs font-bold text-purple">
                      {metric.value}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-white-200">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                <div className="flex items-center -space-x-2">
                  {project.techKeys.slice(0, 5).map((key) => (
                    <div
                      key={key}
                      title={getTechLabel(key)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.18] bg-[#04071d]"
                    >
                      <TechIcon name={key} className="h-3.5 w-3.5" />
                    </div>
                  ))}
                  {project.techKeys.length > 5 && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.18] bg-[#10132e] text-[10px] font-semibold text-white-100">
                      +{project.techKeys.length - 5}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple transition hover:text-white"
                  >
                    Details
                    <FaLocationArrow className="h-2.5 w-2.5" />
                  </button>

                  {project.sourceCode && (
                    <Link
                      href={project.sourceCode}
                      target="_blank"
                      rel="noreferrer noopener"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.04] text-white transition hover:border-purple/50 hover:text-purple"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </PinContainer>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
