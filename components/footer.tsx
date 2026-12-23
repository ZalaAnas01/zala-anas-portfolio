"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FaCheck,
  FaCopy,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaGlobe,
  FaLocationArrow,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";

import { MagicButton } from "@/components/ui/magic-button";
import { links } from "@/config";

export const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(links.ownerEmail);
    } catch {
      // Clipboard blocked fallback
    }
    setCopied(true);
  };

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 3000);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <footer
      id="contact"
      className="no-print relative w-full overflow-hidden pb-12 pt-16"
    >
      <div className="pointer-events-none absolute -bottom-24 left-0 min-h-80 w-full opacity-40">
        <Image
          src="/footer-grid.svg"
          alt=""
          className="h-full w-full object-cover"
          width={1260}
          height={863}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple">
          Contact &amp; Hiring
        </p>
        <h1 className="heading mt-2 lg:max-w-[48vw]">
          Ready to collaborate on your next{" "}
          <span className="text-purple">web, 3D or IoT</span> project?
        </h1>

        <p className="my-5 max-w-xl text-sm text-white-200 md:text-base">
          I&apos;m actively seeking internships, entry-level developer roles,
          and practical engineering collaborations. Feel free to email or call
          directly.
        </p>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-3 text-xs text-white-100 sm:text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0c102b]/80 px-3.5 py-1.5">
            <FaLocationDot className="text-purple" />
            {links.location}
          </span>
          <a
            href={links.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0c102b]/80 px-3.5 py-1.5 transition hover:border-purple/50 hover:text-white"
          >
            <FaPhone className="text-emerald-300" />
            +91 {links.phone}
          </a>
          <a
            href={`mailto:${links.ownerEmail}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0c102b]/80 px-3.5 py-1.5 transition hover:border-purple/50 hover:text-white"
          >
            <FaEnvelope className="text-sky-300" />
            {links.ownerEmail}
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href={`mailto:${links.ownerEmail}`}>
            <MagicButton
              title="Email Zala Anas"
              icon={<FaLocationArrow />}
              position="right"
              asChild
            />
          </Link>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.16] bg-[#0d122e] px-5 text-sm font-medium text-white transition hover:border-purple/60 hover:bg-[#151c45]"
          >
            {copied ? (
              <>
                <FaCheck className="text-emerald-400" />
                Email Copied
              </>
            ) : (
              <>
                <FaCopy className="text-purple" />
                Copy Email
              </>
            )}
          </button>

          <a
            href={links.resumePdf}
            download="Zala_Anas_Resume.pdf"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-transparent px-5 text-sm font-medium text-white-100 transition hover:border-purple/50 hover:text-white"
          >
            <FaDownload className="text-purple" />
            Resume PDF
          </a>
        </div>
      </div>

      <div className="relative z-10 mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 md:flex-row">
        <p className="text-xs font-light text-white-200 md:text-sm">
          Copyright &copy; 2026{" "}
          <Link
            href={links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="font-medium text-purple hover:underline"
          >
            {links.ownerName}
          </Link>{" "}
          &bull; Built with Next.js, Three.js &amp; Framer Motion
        </p>

        <div className="flex items-center gap-3">
          <Link
            href={links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="flex size-10 items-center justify-center rounded-lg border border-white/[0.14] bg-black-200/80 text-white-100 backdrop-blur-lg transition hover:border-purple/60 hover:text-white"
            title={`GitHub (${links.githubHandle})`}
            aria-label={`GitHub (${links.githubHandle})`}
          >
            <FaGithub className="text-lg" />
          </Link>
          <Link
            href={links.portfolio}
            target="_blank"
            rel="noreferrer noopener"
            className="flex size-10 items-center justify-center rounded-lg border border-white/[0.14] bg-black-200/80 text-white-100 backdrop-blur-lg transition hover:border-purple/60 hover:text-white"
            title="Live Portfolio Website"
            aria-label="Live Portfolio Website"
          >
            <FaGlobe className="text-lg" />
          </Link>
        </div>
      </div>
    </footer>
  );
};
