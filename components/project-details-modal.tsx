"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import {
  FaArrowUpRightFromSquare,
  FaGithub,
  FaMicrochip,
  FaXmark,
} from "react-icons/fa6";

import type { ProjectItem } from "@/data";

type ProjectDetailsModalProps = {
  project: ProjectItem | null;
  onClose: () => void;
};

export const ProjectDetailsModal = ({
  project,
  onClose,
}: ProjectDetailsModalProps) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="no-print fixed inset-0 z-[6000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/[0.14] bg-[#060a22] p-6 text-white shadow-2xl md:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.15] bg-[#101638] text-white-100 transition hover:border-purple/60 hover:text-white"
            >
              <FaXmark />
            </button>

            <div className="pr-12">
              <span className="inline-block rounded-full border border-purple/30 bg-purple/10 px-3 py-1 text-xs font-medium text-purple">
                {project.category}
              </span>
              <h2
                id="project-modal-title"
                className="mt-3 text-2xl font-bold text-white md:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-white-200 md:text-base">
                {project.des}
              </p>
            </div>

            <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#13162d]">
              <Image
                src={project.img}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.1] bg-[#0c1130] px-3 py-3 text-center"
                >
                  <div className="text-lg font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-wide text-white-200">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-purple">
                Language Composition
              </h3>
              <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                {project.languages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{
                      width: `${Math.max(lang.pct, 1.5)}%`,
                      backgroundColor: lang.color,
                    }}
                    title={`${lang.name}: ${lang.pct}%`}
                  />
                ))}
              </div>
              <p className="mt-2 text-xs text-white-200">
                {project.languagesText}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-purple">
                Engineering Highlights
              </h3>
              <ul className="mt-3 space-y-3 text-sm leading-relaxed text-white-100">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.pinout && (
              <div className="mt-6">
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-300">
                  <FaMicrochip />
                  ESP32 Hardware &amp; GPIO Pinout
                </h3>
                <div className="mt-3 overflow-x-auto rounded-2xl border border-white/[0.1]">
                  <table className="w-full min-w-[460px] text-left text-xs md:text-sm">
                    <thead className="bg-[#0e1438] text-white-200">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">Component</th>
                        <th className="px-4 py-2.5 font-semibold">Pin / Mode</th>
                        <th className="px-4 py-2.5 font-semibold">Behavior</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.08] bg-[#080c24]">
                      {project.pinout.map((row) => (
                        <tr key={row.pin}>
                          <td className="px-4 py-2.5 font-medium text-white">
                            {row.component}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-xs text-sky-300">
                            {row.pin}
                          </td>
                          <td className="px-4 py-2.5 text-white-100">
                            {row.behavior}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-purple">
                Technologies Used
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/[0.1] bg-[#101638] px-2.5 py-1 text-xs font-medium text-blue-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white-200">
                {project.technologiesUsed}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.1] pt-5">
              <Link
                href={project.sourceCode}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.18] bg-[#101638] px-5 py-2.5 text-sm font-medium text-white transition hover:border-purple/60 hover:bg-[#18204d]"
              >
                <FaGithub />
                View Source Code
              </Link>

              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-xl bg-purple px-5 py-2.5 text-sm font-semibold text-[#06091f] transition hover:bg-purple/90"
                >
                  Open Live Demo
                  <FaArrowUpRightFromSquare className="text-xs" />
                </Link>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
