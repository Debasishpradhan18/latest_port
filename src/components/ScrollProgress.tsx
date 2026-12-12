"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setProgress(Math.max(0, Math.min(1, window.scrollY / maxScroll)));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-[#41230F]/[0.06]"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#41230F] via-[#F58A1F] to-[#FFD5A2]"
        style={{
          transform: `scaleX(${progress.toFixed(4)})`,
          transition: "transform 70ms linear",
        }}
      />
    </div>
  );
}
