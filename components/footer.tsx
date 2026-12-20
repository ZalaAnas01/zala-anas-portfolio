"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaGithub,
  FaLocationArrow,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";

import { MagicButton } from "@/components/ui/magic-button";
import { links } from "@/config";

export const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.ownerEmail);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = links.ownerEmail;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
  };

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 3000);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <footer id="contact" className="relative w-full pb-12 pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 min-h-80 w-full overflow-hidden"
      >
        <Image
          src="/footer-grid.svg"
          alt=""
          className="h-full w-full opacity-45"
          width={1260}
          height={863}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <h2 className="heading lg:max-w-[46vw]">
          Let&apos;s build something <span className="text-purple">reliable</span>{" "}
          together
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-white-200 md:text-base">
          Open to internships, collaborative projects, and learning opportunities
          in full-stack MERN development, interactive 3D web apps, and ESP32 IoT
          systems.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Link href={`mailto:${links.ownerEmail}`}>
            <MagicButton
              title="Send an Email"
              icon={<FaLocationArrow />}
              position="right"
              asChild
            />
          </Link>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.16] bg-[#0b0e26]/80 px-6 text-sm font-medium text-white backdrop-blur-md transition hover:border-purple/50 hover:text-purple"
          >
            {copied ? (
              <>
                <FaCheck className="h-3.5 w-3.5 text-emerald-400" />
                Copied email
              </>
            ) : (
              <>
                <FaCopy className="h-3.5 w-3.5" />
                Copy email address
              </>
            )}
          </button>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-white-100">
          <Link
            href={`mailto:${links.ownerEmail}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#070a24]/85 px-4 py-2 transition hover:border-purple/40 hover:text-purple"
          >
            <FaEnvelope className="h-3.5 w-3.5 text-purple" />
            <span>{links.ownerEmail}</span>
          </Link>

          <Link
            href={links.ownerPhoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#070a24]/85 px-4 py-2 transition hover:border-purple/40 hover:text-purple"
          >
            <FaPhone className="h-3.5 w-3.5 text-purple" />
            <span>{links.ownerPhone}</span>
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#070a24]/85 px-4 py-2">
            <FaLocationDot className="h-3.5 w-3.5 text-purple" />
            <span>{links.ownerLocation}</span>
          </span>
        </div>
      </div>

      <div className="relative z-10 mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row">
        <p className="text-sm font-light text-white-200 md:text-base">
          Copyright &copy; {new Date().getFullYear()}{" "}
          <span className="font-medium text-purple">{links.ownerName}</span> •{" "}
          {links.ownerLocation}
        </p>

        <div className="flex items-center gap-3">
          <Link
            href={links.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            title={`GitHub (@${links.githubHandle})`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-black-300 bg-black-200 bg-opacity-75 text-white backdrop-blur-lg transition hover:border-purple/50 hover:text-purple"
          >
            <FaGithub className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
};
