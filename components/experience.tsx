import Image from "next/image";

import { Button } from "@/components/ui/moving-borders";
import { credentials } from "@/data";

export const Experience = () => {
  return (
    <section id="experience" className="no-print py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple">
          Background &amp; Recognition
        </p>
        <h1 className="heading mt-2">
          Education &amp; <span className="text-purple">credentials</span>
        </h1>
      </div>

      <div className="mt-12 grid w-full grid-cols-1 gap-8 lg:grid-cols-4">
        {credentials.map((item) => (
          <Button
            key={item.id}
            as="div"
            borderRadius="1.75rem"
            className="flex-1 border-slate-800 text-white"
            duration={item.duration}
          >
            <div className="flex w-full flex-col gap-4 p-5 text-left md:p-6 lg:flex-row lg:items-center lg:p-8">
              <Image
                width={95}
                height={87}
                src={item.thumbnail}
                alt={item.title}
                className="w-16 shrink-0 md:w-20 lg:w-24"
              />

              <div className="lg:ms-3">
                <span className="inline-block rounded-full border border-purple/30 bg-purple/10 px-2.5 py-0.5 text-[11px] font-medium text-purple">
                  {item.badge}
                </span>
                <h2 className="mt-2 text-start text-lg font-bold text-white md:text-xl lg:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-2 text-start text-sm font-normal leading-relaxed text-white-100">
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
