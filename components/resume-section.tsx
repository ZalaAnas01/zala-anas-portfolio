"use client";

import Link from "next/link";
import { FaDownload, FaPrint } from "react-icons/fa6";

import { links } from "@/config";
import {
  achievement,
  certification,
  education,
  professionalSummary,
  projects,
  skillGroups,
} from "@/data";

export const ResumeSection = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-20">
      <div className="no-print mx-auto mb-8 flex max-w-4xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple">
            ATS-Ready Overview
          </p>
          <h1 className="mt-1 text-3xl font-bold text-white md:text-4xl">
            Resume <span className="text-purple">snapshot</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.16] bg-[#0e1330] px-4 py-2.5 text-sm font-medium text-white transition hover:border-purple/60 hover:bg-[#171d45]"
          >
            <FaPrint className="text-sky-300" />
            Print / Save A4
          </button>
          <a
            href={links.resumePdf}
            download="Zala_Anas_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl bg-purple px-4 py-2.5 text-sm font-semibold text-[#06091f] transition hover:bg-purple/90"
          >
            <FaDownload />
            Download PDF
          </a>
        </div>
      </div>

      <article className="print-only-resume mx-auto max-w-4xl rounded-3xl border border-white/[0.14] bg-[#070b22]/95 p-6 shadow-2xl md:p-10">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-white/[0.12] pb-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
              {links.ownerName.toUpperCase()}
            </h2>
            <p className="mt-1 text-sm font-medium text-blue-100">
              {links.role}
            </p>
            <p className="mt-1.5 text-xs text-white-200">
              {links.location} &bull;{" "}
              <a href={links.phoneHref} className="hover:underline">
                {links.phone}
              </a>{" "}
              &bull;{" "}
              <a
                href={`mailto:${links.ownerEmail}`}
                className="hover:underline"
              >
                {links.ownerEmail}
              </a>
            </p>
            <p className="mt-1 text-xs text-white-200">
              Portfolio:{" "}
              <Link
                href={links.portfolio}
                target="_blank"
                rel="noreferrer noopener"
                className="text-purple hover:underline"
              >
                {links.portfolio}
              </Link>
            </p>
          </div>

          <div className="sm:text-right">
            <p className="text-[11px] font-bold uppercase tracking-widest text-purple">
              GitHub Profile
            </p>
            <Link
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-0.5 block text-xs font-medium text-blue-100 hover:underline"
            >
              {links.github}
            </Link>
            <p className="mt-0.5 text-xs text-white-200">
              {links.githubHandle} &bull; 3 Featured Projects
            </p>
          </div>
        </header>

        {/* Summary */}
        <div className="mt-5">
          <h3 className="border-b border-white/[0.12] pb-1 text-xs font-bold uppercase tracking-widest text-purple">
            Professional Summary
          </h3>
          <p className="mt-2.5 text-xs leading-relaxed text-white-100 md:text-sm">
            {professionalSummary}
          </p>
        </div>

        {/* Education */}
        <div className="mt-5">
          <h3 className="border-b border-white/[0.12] pb-1 text-xs font-bold uppercase tracking-widest text-purple">
            Education
          </h3>
          <div className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs text-white-100 sm:grid-cols-2 md:text-sm">
            <p>
              <strong className="text-white">Diploma / Degree:</strong>{" "}
              {education.degree}
            </p>
            <p>
              <strong className="text-white">Institute:</strong>{" "}
              {education.institute}
            </p>
            <p>
              <strong className="text-white">Semester / Year:</strong>{" "}
              {education.semester}
            </p>
            <p>
              <strong className="text-white">CGPA:</strong> {education.cgpa}
            </p>
          </div>
        </div>

        {/* Technical Skills */}
        <div className="mt-5">
          <h3 className="border-b border-white/[0.12] pb-1 text-xs font-bold uppercase tracking-widest text-purple">
            Technical Skills
          </h3>
          <div className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-white-100 md:text-[13px]">
            {skillGroups.map((group) => (
              <p key={group.id}>
                <strong className="text-white">{group.label}:</strong>{" "}
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </div>

        {/* Academic & GitHub Projects */}
        <div className="mt-5">
          <h3 className="border-b border-white/[0.12] pb-1 text-xs font-bold uppercase tracking-widest text-purple">
            Academic &amp; GitHub Projects
          </h3>
          <div className="mt-3 space-y-4">
            {projects.map((project, idx) => (
              <div key={project.id} className="text-xs leading-relaxed">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h4 className="text-sm font-bold text-white">
                    {idx + 1}. {project.title}
                  </h4>
                  <div className="flex flex-wrap gap-x-2 text-[11px] text-purple">
                    <Link
                      href={project.sourceCode}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="hover:underline"
                    >
                      {project.sourceCode}
                    </Link>
                    {project.liveUrl && (
                      <>
                        <span className="text-white-200">|</span>
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="text-sky-300 hover:underline"
                        >
                          Live: zalaanas01.github.io/ECommerce-Hub
                        </Link>
                      </>
                    )}
                  </div>
                </div>
                <p className="mt-1 text-white-200">
                  <strong className="text-white">Programming Languages:</strong>{" "}
                  {project.languagesText}
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-white-100">
                  {project.highlights.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
                <p className="mt-1.5 text-white-200">
                  <strong className="text-white">Technologies Used:</strong>{" "}
                  {project.technologiesUsed}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement */}
        <div className="mt-5">
          <h3 className="border-b border-white/[0.12] pb-1 text-xs font-bold uppercase tracking-widest text-purple">
            Achievement
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-white-100 md:text-[13px]">
            <strong className="text-white">{achievement.title}</strong>,{" "}
            {achievement.event}, {achievement.institute} ({achievement.date}).{" "}
            {achievement.description}
          </p>
        </div>

        {/* Certification */}
        <div className="mt-5">
          <h3 className="border-b border-white/[0.12] pb-1 text-xs font-bold uppercase tracking-widest text-purple">
            Certification &amp; Training
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-white-100 md:text-[13px]">
            <strong className="text-white">{certification.title}:</strong>{" "}
            {certification.program} ({certification.details}).
          </p>
        </div>
      </article>
    </section>
  );
};
