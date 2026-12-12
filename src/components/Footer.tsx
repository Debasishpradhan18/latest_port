"use client";

import { useSyncExternalStore } from "react";
import { portfolioData } from "@/data/portfolio";

const emptySubscribe = () => () => {};

export function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  const { identity } = portfolioData;

  return (
    <footer className="px-4 pt-4 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 border-t border-[#41230F]/10 pt-7 text-sm text-[#847568] sm:flex-row">
        <p>
          © {currentYear} {identity.fullName}
        </p>
        <p className="font-tech-mono text-[11px] tracking-[0.18em] uppercase text-[#847568]/85">
          {identity.professionalTitle}
        </p>
      </div>
    </footer>
  );
}
