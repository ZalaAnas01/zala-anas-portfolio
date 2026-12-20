"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { IoCopyOutline, IoCheckmark } from "react-icons/io5";
import dynamic from "next/dynamic";

import { links } from "@/config";
import { techStack } from "@/data";
import { cn } from "@/lib/utils";

import { BackgroundGradientAnimation } from "./background-gradient-animation";
import { MagicButton } from "./magic-button";
import { GridGlobe } from "../grid-globe";

const BentoGridLottie = dynamic(() => import("./bento-grid-lottie"), {
  ssr: false,
});

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-5 md:gap-8",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  id,
  className,
  title,
  description,
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  id?: number;
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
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
    const copyTimeout = setTimeout(() => setCopied(false), 3500);
    return () => clearTimeout(copyTimeout);
  }, [copied]);

  return (
    <div
      className={cn(
        "group/bento relative row-span-1 flex flex-col justify-between space-y-4 overflow-hidden rounded-3xl border border-white/[0.1] shadow-input transition duration-200 hover:border-purple/30 hover:shadow-xl",
        className
      )}
      style={{
        background:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      <div className={cn("h-full", id === 6 && "flex justify-center")}>
        <div className="pointer-events-none absolute inset-0 h-full w-full">
          {img && (
            <Image
              width={689}
              height={541}
              src={img}
              alt=""
              aria-hidden="true"
              className={cn(
                "h-full w-full object-cover object-center",
                imgClassName
              )}
            />
          )}
        </div>

        {(id === 1 || id === 5) && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04071d] via-[#04071d]/55 to-transparent"
          />
        )}

        <div
          className={cn(
            "pointer-events-none absolute right-0 -mb-5",
            id === 5 && "w-full opacity-70"
          )}
        >
          {spareImg && (
            <Image
              width={208}
              height={96}
              src={spareImg}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover object-center"
            />
          )}
        </div>

        {id === 6 && <BackgroundGradientAnimation />}

        <div
          className={cn(
            "relative flex min-h-40 flex-col p-5 transition duration-200 group-hover/bento:translate-x-1 md:h-full lg:p-10",
            titleClassName
          )}
        >
          {description && (
            <div className="z-20 mb-1 font-sans text-xs font-medium uppercase tracking-widest text-purple md:text-xs">
              {description}
            </div>
          )}

          <div className="z-20 max-w-md font-sans text-lg font-bold leading-snug text-white lg:text-2xl xl:text-3xl">
            {title}
          </div>

          {id === 1 && (
            <p className="z-20 mt-3 max-w-lg text-sm leading-relaxed text-white-200 md:text-base">
              Motivated Diploma IT student at Government Polytechnic Palanpur
              with hands-on experience in full-stack MERN development,
              interactive 3D learning apps, and fail-safe ESP32 IoT alerting.
            </p>
          )}

          {id === 2 && <GridGlobe />}

          {id === 3 && (
            <div className="absolute -right-2 top-1/2 flex w-fit -translate-y-1/2 gap-2 lg:gap-4">
              <div className="flex flex-col gap-2.5 lg:gap-4">
                {techStack.stack1.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/[0.08] bg-[#10132e]/90 px-3 py-2 text-center text-xs font-medium text-white-100 lg:px-4 lg:py-3 lg:text-sm"
                  >
                    {item}
                  </span>
                ))}
                <span className="rounded-lg bg-[#10132e]/50 px-3 py-3 text-center" />
              </div>

              <div className="flex flex-col gap-2.5 lg:gap-4">
                <span className="rounded-lg bg-[#10132e]/50 px-3 py-3 text-center" />
                {techStack.stack2.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/[0.08] bg-[#10132e]/90 px-3 py-2 text-center text-xs font-medium text-white-100 lg:px-4 lg:py-3 lg:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {id === 6 && (
            <div className="group relative mt-5 flex flex-col items-center">
              <BentoGridLottie copied={copied} />

              <MagicButton
                title={copied ? "Email copied!" : "Copy my email"}
                icon={copied ? <IoCheckmark /> : <IoCopyOutline />}
                position="left"
                otherClasses="!bg-[#161a31]"
                handleClick={handleCopy}
                asChild
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
