import Image from "next/image";

import { Button } from "@/components/ui/moving-borders";
import { credentials } from "@/data";

export const Credentials = () => {
  return (
    <section id="credentials" className="py-20">
      <h2 className="heading">
        Education, <span className="text-purple">awards &amp; credentials</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-white-200 md:text-base">
        Academic background, exhibition recognition, and industry training.
      </p>

      <div className="mt-12 grid w-full grid-cols-1 gap-8 lg:grid-cols-4">
        {credentials.map((item) => (
          <Button
            key={item.id}
            as="div"
            borderRadius="1.75rem"
            className="flex-1 border-slate-800 text-white"
            duration={item.duration}
          >
            <div className="flex h-full w-full flex-col gap-4 p-5 py-6 text-left sm:flex-row sm:items-center lg:p-8">
              <Image
                width={95}
                height={87}
                src={item.thumbnail}
                alt={item.title}
                className="w-16 shrink-0 sm:w-20 lg:w-24"
              />

              <div className="sm:ms-2">
                <span className="inline-flex items-center rounded-full border border-purple/30 bg-purple/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-purple">
                  {item.badge}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-snug text-white md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-blue-100/90 md:text-sm">
                  {item.meta}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-white-200">
                  {item.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};
