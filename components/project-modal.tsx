"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import {
  FaArrowUpRightFromSquare,
  FaCircleCheck,
  FaGithub,
  FaXmark,
} from "react-icons/fa6";

import type { ProjectItem } from "@/data";

type ProjectModalProps = {
  project: ProjectItem | null;
  onClose: () => void;
};

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[6000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/[0.15] bg-[#060920] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.08] sm:h-64">
          <Image
            src={project.img}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060920] via-[#060920]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:border-purple/60 hover:text-purple"
          >
            <FaXmark className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-flex items-center rounded-full border border-purple/35 bg-[#0b0e26]/85 px-3 py-1 text-xs font-medium text-purple backdrop-blur-md">
              {project.badge}
            </span>
            <h2
              id="project-modal-title"
              className="mt-2 text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-white-200 sm:text-base">
            {project.des}
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/[0.08] bg-[#0b0f2c]/80 px-3 py-3 text-center"
              >
                <div className="text-base font-bold text-purple sm:text-lg">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-[11px] uppercase tracking-wider text-white-200">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Key Engineering Highlights
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-white-100"
                >
                  <FaCircleCheck className="mt-1 h-4 w-4 shrink-0 text-purple" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.specs && project.specs.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Hardware Pinout &amp; Embedded Endpoints
              </h3>
              <div className="mt-3 overflow-hidden rounded-2xl border border-white/[0.1]">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-white/[0.08]">
                    {project.specs.map((spec) => (
                      <tr key={spec.label} className="bg-[#0b0f2c]/60">
                        <th className="w-2/5 px-4 py-2.5 font-medium text-purple">
                          {spec.label}
                        </th>
                        <td className="px-4 py-2.5 text-white-100">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Technologies Used
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/[0.1] bg-[#101536] px-3 py-1.5 text-xs font-medium text-white-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
            {project.sourceCode && (
              <Link
                href={project.sourceCode}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-xl border border-purple/40 bg-purple/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple/25"
              >
                <FaGithub className="h-4 w-4" />
                View Source Code
                <FaArrowUpRightFromSquare className="h-3 w-3" />
              </Link>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/[0.15] bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white-100 transition hover:bg-white/[0.1]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
