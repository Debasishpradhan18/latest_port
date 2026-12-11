"use client";

import React, { useCallback, useRef } from "react";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  tiltIntensity?: number;
  enableTilt?: boolean;
  enableReflection?: boolean;
  accent?: "gold" | "vermilion";
}

export function GlassCard({
  children,
  className = "",
  tiltIntensity = 7,
  enableTilt = true,
  enableReflection = true,
  accent = "gold",
  style,
  onPointerMove,
  onPointerLeave,
  ...rest
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const allowInteractive = useInteractiveMotion();

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      if (!allowInteractive || !cardRef.current) return;

      const el = cardRef.current;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      if (enableReflection) {
        el.style.setProperty("--pointer-x", `${(px * 100).toFixed(2)}%`);
        el.style.setProperty("--pointer-y", `${(py * 100).toFixed(2)}%`);
        el.style.setProperty("--reflection-opacity", "1");
      }

      if (enableTilt) {
        const rotateY = (px - 0.5) * 2 * tiltIntensity;
        const rotateX = (0.5 - py) * 2 * tiltIntensity;
        el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`;
      }
    },
    [allowInteractive, enableReflection, enableTilt, onPointerMove, tiltIntensity],
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(e);
      if (!cardRef.current) return;
      const el = cardRef.current;
      el.style.setProperty("--reflection-opacity", "0");
      if (enableTilt) {
        el.style.transform =
          "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
      }
    },
    [enableTilt, onPointerLeave],
  );

  const glowColor =
    accent === "vermilion"
      ? "rgba(201, 75, 60, 0.16)"
      : "rgba(245, 183, 107, 0.16)";

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`glass-surface group overflow-hidden ${className}`}
      style={{
        transition:
          "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), border-color 360ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 360ms cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: allowInteractive && enableTilt ? "transform" : undefined,
        ...style,
      }}
      {...rest}
    >
      {enableReflection && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: "var(--reflection-opacity, 0)",
            background: `radial-gradient(420px circle at var(--pointer-x, 50%) var(--pointer-y, 50%), ${glowColor}, rgba(242, 240, 234, 0.05) 36%, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
