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
        "mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-5",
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
      // Fallback ignored if clipboard blocked
    }
    setCopied(true);
  };

  useEffect(() => {
    if (!copied) return;
    const copyTimeout = setTimeout(() => {
      setCopied(false);
    }, 3500);
    return () => clearTimeout(copyTimeout);
  }, [copied]);

  return (
    <div
      className={cn(
        "group/bento relative row-span-1 flex flex-col justify-between space-y-4 overflow-hidden rounded-3xl border border-white/[0.1] shadow-input transition duration-200 hover:border-purple/35 hover:shadow-xl",
        className
      )}
      style={{
        background:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      <div className={cn("relative h-full", id === 6 && "flex justify-center")}>
        <div className="pointer-events-none absolute inset-0 h-full w-full">
          {img && (
            <Image
              width={689}
              height={541}
              src={img}
              alt=""
              className={cn("object-cover object-center", imgClassName)}
            />
          )}
          {id === 1 && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#04071d] via-[#04071d]/45 to-transparent" />
          )}
        </div>

        <div
          className={cn(
            "pointer-events-none absolute bottom-0 right-0",
            id === 5 && "w-full opacity-80"
          )}
        >
          {spareImg && (
            <Image
              width={208}
              height={96}
              src={spareImg}
              alt=""
              className="h-full w-full object-cover object-center"
            />
          )}
        </div>

        {id === 6 && <BackgroundGradientAnimation />}

        <div
          className={cn(
            "relative flex min-h-48 flex-col p-6 transition duration-200 group-hover/bento:translate-x-1 md:h-full lg:p-8",
            titleClassName,
            id === 3 && "flex-row items-center justify-between gap-4 group-hover/bento:translate-x-0"
          )}
        >
          <div className={cn("z-20 flex flex-col", id === 3 && "min-w-0 flex-1 pr-2")}>
            <div className="font-sans text-xs font-medium text-[#c1c2d3] md:text-sm">
              {description}
            </div>

            <div
              className={cn(
                "mt-1 max-w-md font-sans text-lg font-bold leading-snug text-white lg:text-2xl",
                id === 1 && "max-w-lg lg:text-3xl",
                id === 3 && "max-w-none text-xl lg:text-2xl"
              )}
            >
              {title}
            </div>
          </div>

          {id === 2 && <GridGlobe />}

          {id === 3 && (
            <div className="z-20 flex shrink-0 gap-2 lg:gap-2.5">
              <div className="flex flex-col gap-2">
                {techStack.stack1.map((item) => (
                  <span
                    key={item}
                    className="whitespace-nowrap rounded-lg border border-white/[0.08] bg-[#10132e]/95 px-2.5 py-2 text-center text-[11px] font-medium text-blue-100 lg:px-3 lg:py-2.5 lg:text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-2 pt-3">
                {techStack.stack2.map((item) => (
                  <span
                    key={item}
                    className="whitespace-nowrap rounded-lg border border-white/[0.08] bg-[#10132e]/95 px-2.5 py-2 text-center text-[11px] font-medium text-purple lg:px-3 lg:py-2.5 lg:text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {id === 6 && (
            <div className="group relative z-20 mt-5">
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
