"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

export function PageLoader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      const immediate = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(immediate);
    }

    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, 620);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1020);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden={phase === "fading"}
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#FAF6EF] transition-opacity duration-400 ease-out ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        {/* Animated chocolate-brown DP emblem */}
        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#41230F] to-[#1C1009] shadow-[0_20px_42px_rgba(65,35,15,0.22),inset_0_1px_2px_rgba(255,213,162,0.35)] transition-transform duration-500"
          style={{
            transform: phase === "fading" ? "scale(0.94)" : "scale(1)",
          }}
        >
          <span className="font-heading-sans text-2xl font-extrabold tracking-tight text-[#FFFCF8]">
            {portfolioData.identity.monogram}
          </span>
        </div>

        {/* Thin orange progress line */}
        <div className="h-[2px] w-28 overflow-hidden rounded-full bg-[#41230F]/10">
          <div className="h-full w-full origin-left animate-[loaderProgress_620ms_cubic-bezier(0.22,1,0.36,1)_forwards] bg-gradient-to-r from-[#41230F] via-[#F58A1F] to-[#FFD5A2]" />
        </div>
      </div>
    </div>
  );
}
