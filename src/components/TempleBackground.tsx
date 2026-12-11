"use client";

import { useEffect, useRef } from "react";
import { portfolioData } from "@/data/portfolio";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";

interface TempleBackgroundProps {
  sceneOnly: boolean;
  scrollProgress?: number;
}

export function TempleBackground({
  sceneOnly,
  scrollProgress = 0,
}: TempleBackgroundProps) {
  const imageLayerRef = useRef<HTMLDivElement>(null);
  const lanternGlowRef = useRef<HTMLDivElement>(null);
  const interactiveMotion = useInteractiveMotion();

  const backgroundUrl =
    portfolioData.identity.backgroundImageUrl || "/images/temple-night-bg.jpg";

  useEffect(() => {
    const layer = imageLayerRef.current;
    if (!layer) return;

    if (!interactiveMotion) {
      layer.style.transform = `translate3d(0px, 0px, 0px) scale(${(
        1.03 +
        scrollProgress * 0.04
      ).toFixed(4)})`;
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      const scale = 1.05 + scrollProgress * 0.05;
      const scrollYOffset = -scrollProgress * 18;
      layer.style.transform = `translate3d(${currentX.toFixed(2)}px, ${(
        currentY + scrollYOffset
      ).toFixed(2)}px, 0px) scale(${scale.toFixed(4)})`;

      if (lanternGlowRef.current) {
        lanternGlowRef.current.style.transform = `translate3d(${(
          currentX * 0.45
        ).toFixed(2)}px, ${(currentY * 0.45).toFixed(2)}px, 0px)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      targetX = -nx * 14;
      targetY = -ny * 9;
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [interactiveMotion, scrollProgress]);

  return (
    <>
      <div className="shader-frame" aria-hidden="true">
        {/* Parallax Temple Night Artwork */}
        <div
          ref={imageLayerRef}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
          style={{
            backgroundImage: `url("${backgroundUrl}")`,
            transform: "translate3d(0px, 0px, 0px) scale(1.05)",
          }}
        />

        {/* Subtle warm lantern breathing aura over temple focal area */}
        <div
          ref={lanternGlowRef}
          className="pointer-events-none absolute inset-0 animate-[lanternPulse_7s_ease-in-out_infinite] will-change-transform"
          style={{
            background:
              "radial-gradient(36% 42% at 68% 48%, rgba(245, 183, 107, 0.14) 0%, rgba(201, 75, 60, 0.05) 45%, transparent 78%)",
            mixBlendMode: "screen",
          }}
        />

        {/* Subtle drifting mountain mist layer */}
        <div
          className="pointer-events-none absolute inset-0 opacity-45 animate-[mistDrift_18s_ease-in-out_infinite_alternate]"
          style={{
            background:
              "radial-gradient(55% 32% at 32% 76%, rgba(148, 168, 191, 0.12) 0%, transparent 72%)",
          }}
        />
      </div>

      <div
        className={`temple-atmospheric-vignette${sceneOnly ? " is-scene-only" : ""}`}
        aria-hidden="true"
      />
    </>
  );
}
