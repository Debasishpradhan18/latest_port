"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";
import { FloatingBadge } from "./FloatingBadge";
import { TechIcon } from "./TechIcon";

const HeroBackdropCanvas = dynamic(() => import("./HeroBackdropCanvas"), {
  ssr: false,
  loading: () => null,
});

class WebGLBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface PortraitSceneProps {
  scrollProgress: number;
}

export function PortraitScene({ scrollProgress }: PortraitSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const interactive = useInteractiveMotion();
  const [inView, setInView] = useState(true);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const { identity } = portfolioData;
  const hasPortrait =
    Boolean(identity.portraitUrl && identity.portraitUrl.trim()) && !imgFailed;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? true),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!interactive) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.09;
      curY += (targetY - curY) * 0.09;
      setPointer((prev) => {
        if (
          Math.abs(prev.x - curX) < 0.002 &&
          Math.abs(prev.y - curY) < 0.002
        ) {
          return prev;
        }
        return { x: curX, y: curY };
      });
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, [interactive]);

  const portraitTiltX = interactive ? -pointer.y * 4 : 0;
  const portraitTiltY = interactive ? pointer.x * 5 : 0;
  const portraitScrollY = -scrollProgress * 34;

  const badgeParallaxX = interactive ? pointer.x * 16 : 0;
  const badgeParallaxY = interactive ? pointer.y * 12 : 0;

  const fallbackOrb = (
    <div
      aria-hidden="true"
      className="h-72 w-72 rounded-[44%_56%_58%_42%/46%_42%_58%_54%] bg-gradient-to-br from-[#FFD5A2] via-[#F58A1F]/80 to-[#E87A14]/70 opacity-75 blur-[1px] shadow-[0_32px_70px_rgba(245,138,31,0.28)] sm:h-88 sm:w-88"
    />
  );

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex h-[380px] w-full max-w-[480px] items-center justify-center sm:h-[460px] lg:h-[520px]"
      style={{ perspective: "1200px" }}
    >
      {/* Layer 1: Diffused radial peach & orange natural light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full opacity-90 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(255, 213, 162, 0.72) 0%, rgba(245, 138, 31, 0.22) 48%, transparent 74%)",
        }}
      />

      {/* Layer 5 (back arc): Soft curved decorative SVG line & minimal orange dots */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 460"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
        style={{
          transform: `translate3d(${(badgeParallaxX * -0.4).toFixed(1)}px, ${(
            badgeParallaxY * -0.4
          ).toFixed(1)}px, 0)`,
        }}
      >
        <path
          d="M 55 320 C 75 140, 215 48, 385 110"
          fill="none"
          stroke="rgba(245, 138, 31, 0.34)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle cx="72" cy="245" r="4.5" fill="#F58A1F" opacity="0.65" />
        <circle cx="382" cy="112" r="5" fill="#F58A1F" opacity="0.85" />
        <circle cx="354" cy="360" r="3.5" fill="#41230F" opacity="0.35" />
      </svg>

      {/* Layer 2: Organic 3D R3F backdrop object */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[340px] w-[340px] sm:h-[430px] sm:w-[430px]">
          <WebGLBoundary fallback={fallbackOrb}>
            <HeroBackdropCanvas
              pointer={pointer}
              scrollProgress={scrollProgress}
              active={inView && interactive}
            />
          </WebGLBoundary>
        </div>
      </div>

      {/* Layer 3: Portrait (/images/profile.png) or Luxury DP Monogram Sculpture */}
      <div
        className="relative z-10 flex items-end justify-center transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: `translate3d(${(pointer.x * 6).toFixed(1)}px, ${(
            pointer.y * 5 +
            portraitScrollY
          ).toFixed(1)}px, 0) rotateX(${portraitTiltX.toFixed(
            2,
          )}deg) rotateY(${portraitTiltY.toFixed(2)}deg)`,
        }}
      >
        {hasPortrait && identity.portraitUrl ? (
          <div className="relative flex flex-col items-center">
            {/* Warm arch backdrop card so head & shoulders extend naturally above */}
            <div className="relative h-[270px] w-[230px] rounded-[36px] bg-gradient-to-b from-[#FFD5A2]/55 via-[#F58A1F]/30 to-[#F3EDE4]/85 shadow-[0_28px_60px_rgba(65,35,15,0.18),inset_0_2px_2px_rgba(255,255,255,0.8)] sm:h-[320px] sm:w-[275px]" />
            <div className="pointer-events-none absolute -top-12 bottom-0 flex items-end justify-center">
              <Image
                src={identity.portraitUrl}
                alt={identity.portraitAlt}
                width={320}
                height={390}
                priority
                unoptimized
                onError={() => setImgFailed(true)}
                className="h-[320px] w-auto max-w-[290px] object-contain object-bottom drop-shadow-[0_22px_36px_rgba(28,16,9,0.22)] sm:h-[385px] sm:max-w-[340px]"
              />
            </div>
            {/* Ground contact shadow */}
            <div
              aria-hidden="true"
              className="mt-3 h-4 w-48 rounded-full bg-[#41230F]/18 blur-md"
            />
          </div>
        ) : (
          /* Temporary Sculpted DP Monogram Composition */
          <div className="relative flex flex-col items-center">
            <div className="luxury-glass relative flex h-[270px] w-[235px] flex-col items-center justify-between p-7 sm:h-[318px] sm:w-[276px] sm:p-9">
              <div className="flex w-full items-center justify-between">
                <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#847568] uppercase">
                  DEV · 2026
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#F58A1F] shadow-[0_0_10px_rgba(245,138,31,0.65)]" />
              </div>

              <div className="relative flex h-32 w-32 items-center justify-center rounded-[28px] bg-gradient-to-br from-[#41230F] via-[#2B1508] to-[#1C1009] shadow-[0_20px_40px_rgba(65,35,15,0.28),inset_0_2px_2px_rgba(255,213,162,0.35)] sm:h-36 sm:w-36">
                <span className="font-heading-sans text-5xl font-extrabold tracking-tight text-[#FFFCF8] sm:text-6xl">
                  {identity.monogram}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -bottom-2 h-6 w-6 rounded-full border-2 border-[#FFFCF8] bg-gradient-to-b from-[#FFA743] to-[#F58218] shadow-md"
                />
              </div>

              <div className="w-full text-center">
                <p className="font-heading-sans text-sm font-bold text-[#1C1009]">
                  {identity.fullName}
                </p>
                <p className="font-tech-mono mt-0.5 text-[10px] tracking-[0.18em] text-[#847568] uppercase">
                  {identity.professionalTitle}
                </p>
              </div>
            </div>
            {/* Realistic contact shadow */}
            <div
              aria-hidden="true"
              className="mt-4 h-4 w-44 rounded-full bg-[#41230F]/18 blur-md"
            />
          </div>
        )}
      </div>

      {/* Layer 4: Floating Translucent 3D Technology Badges & Icons */}
      <FloatingBadge
        className="absolute top-6 left-1 z-20 sm:top-8 sm:left-0"
        style={{
          transform: `translate3d(${(badgeParallaxX * 0.9).toFixed(1)}px, ${(
            badgeParallaxY * 0.9 -
            scrollProgress * 46
          ).toFixed(1)}px, 35px) rotateY(${(pointer.x * 6).toFixed(1)}deg)`,
        }}
      >
        <TechIcon icon="react" className="h-4 w-4" />
        <span className="font-heading-sans font-semibold">React.js</span>
      </FloatingBadge>

      <FloatingBadge
        className="absolute right-0 bottom-14 z-20 sm:right-2 sm:bottom-18"
        style={{
          transform: `translate3d(${(badgeParallaxX * -1.1).toFixed(1)}px, ${(
            badgeParallaxY * -0.95 -
            scrollProgress * 28
          ).toFixed(1)}px, 45px) rotateY(${(pointer.x * -5).toFixed(1)}deg)`,
        }}
      >
        <TechIcon icon="python" className="h-4 w-4" />
        <span className="font-heading-sans font-semibold">Python</span>
      </FloatingBadge>

      <FloatingBadge
        className="hidden sm:inline-flex absolute right-2 top-12 z-20"
        style={{
          transform: `translate3d(${(badgeParallaxX * 0.75).toFixed(1)}px, ${(
            badgeParallaxY * -0.8 -
            scrollProgress * 60
          ).toFixed(1)}px, 28px)`,
        }}
      >
        <span className="h-2 w-2 rounded-full bg-[#F58A1F]" />
        <span className="font-tech-mono text-[10px] tracking-[0.16em] uppercase text-[#41230F]">
          B.Tech CSE
        </span>
      </FloatingBadge>

      {/* Translucent floating orbital tech icon pills */}
      <div
        aria-hidden="true"
        className="luxury-glass pointer-events-none absolute top-1/2 -left-2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-2xl p-0 sm:left-1"
        style={{
          transform: `translate3d(${(badgeParallaxX * 1.25).toFixed(1)}px, ${(
            badgeParallaxY * 0.65 -
            scrollProgress * 52
          ).toFixed(1)}px, 40px) rotate(${(pointer.x * 7).toFixed(1)}deg)`,
        }}
      >
        <TechIcon icon="javascript" className="h-5 w-5" />
      </div>

      <div
        aria-hidden="true"
        className="luxury-glass pointer-events-none absolute bottom-10 left-4 z-20 flex h-11 w-11 items-center justify-center rounded-2xl p-0 sm:left-8"
        style={{
          transform: `translate3d(${(badgeParallaxX * -0.85).toFixed(1)}px, ${(
            badgeParallaxY * 1.15 -
            scrollProgress * 36
          ).toFixed(1)}px, 32px) rotate(${(pointer.y * -6).toFixed(1)}deg)`,
        }}
      >
        <TechIcon icon="mongodb" className="h-5 w-5" />
      </div>

      <div
        aria-hidden="true"
        className="luxury-glass pointer-events-none hidden sm:flex absolute top-1/2 -right-1 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-2xl p-0"
        style={{
          transform: `translate3d(${(badgeParallaxX * -1.2).toFixed(1)}px, ${(
            badgeParallaxY * -0.7 -
            scrollProgress * 44
          ).toFixed(1)}px, 42px) rotate(${(pointer.x * -6).toFixed(1)}deg)`,
        }}
      >
        <TechIcon icon="express" className="h-5 w-5" />
      </div>

      <div
        aria-hidden="true"
        className="luxury-glass pointer-events-none hidden sm:flex absolute top-20 left-12 z-20 h-10 w-10 items-center justify-center rounded-2xl p-0"
        style={{
          transform: `translate3d(${(badgeParallaxX * 0.6).toFixed(1)}px, ${(
            badgeParallaxY * 0.9 -
            scrollProgress * 64
          ).toFixed(1)}px, 24px)`,
        }}
      >
        <TechIcon icon="mysql" className="h-4 w-4" />
      </div>
    </div>
  );
}
