"use client";

interface ScrollProgressProps {
  progress: number;
  hidden?: boolean;
}

export function ScrollProgress({ progress, hidden = false }: ScrollProgressProps) {
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 right-0 left-0 z-40 h-[2px] bg-white/[0.04] transition-opacity duration-500 ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#C94B3C] via-[#F5B76B] to-[#F2F0EA]/90 shadow-[0_0_12px_rgba(245,183,107,0.55)]"
        style={{
          transform: `scaleX(${clamped.toFixed(4)})`,
          transition: "transform 80ms linear",
        }}
      />
    </div>
  );
}
