"use client";

import { portfolioData } from "@/data/portfolio";
import { TechIcon, type AnyTechIconKey } from "./TechIcon";

function MarqueePill({
  name,
  icon,
}: {
  name: string;
  icon: AnyTechIconKey;
}) {
  return (
    <div
      tabIndex={0}
      className="soft-raised mx-2.5 inline-flex shrink-0 items-center gap-3 rounded-full px-5 py-3 text-sm font-semibold text-[#1C1009] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5 sm:mx-3 sm:px-6 sm:py-3.5 sm:text-[15px]"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3EDE4] shadow-[inset_0_1px_2px_rgba(65,35,15,0.08)]">
        <TechIcon icon={icon} className="h-4 w-4" />
      </span>
      <span className="whitespace-nowrap">{name}</span>
    </div>
  );
}

export function TechnologyMarquee() {
  const { rowOne, rowTwo } = portfolioData.marquee;

  const rowOneRepeated = [...rowOne, ...rowOne, ...rowOne, ...rowOne];
  const rowTwoRepeated = [...rowTwo, ...rowTwo, ...rowTwo, ...rowTwo];

  return (
    <section
      aria-label="Core technologies marquee"
      className="marquee-wrapper relative py-10 sm:py-14"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FAF6EF] to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FAF6EF] to-transparent sm:w-32"
      />

      <div className="space-y-4 overflow-hidden">
        {/* Row 1: Right to Left */}
        <div className="flex w-max marquee-track-left">
          {rowOneRepeated.map((item, idx) => (
            <MarqueePill
              key={`r1-${item.name}-${idx}`}
              name={item.name}
              icon={item.icon}
            />
          ))}
        </div>

        {/* Row 2: Left to Right */}
        <div className="flex w-max marquee-track-right">
          {rowTwoRepeated.map((item, idx) => (
            <MarqueePill
              key={`r2-${item.name}-${idx}`}
              name={item.name}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
