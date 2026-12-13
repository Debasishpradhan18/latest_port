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
  const portraitScrollY = -scrollProgress * 30;

  const badgeParallaxX = interactive ? pointer.x * 14 : 0;
  const badgeParallaxY = interactive ? pointer.y * 10 : 0;

  const fallbackOrb = (
    <div
      aria-hidden="true"
      className="h-72 w-72 rounded-[44%_56%_58%_42%/46%_42%_58%_54%] bg-gradient-to-br from-[#FFD5A2] via-[#F58A1F]/80 to-[#E87A14]/70 opacity-75 blur-[1px] shadow-[0_32px_70px_rgba(245,138,31,0.28)] sm:h-88 sm:w-88"
    />
  );

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex h-[380px] w-full max-w-[460px] items-center justify-center sm:h-[450px] lg:h-[500px]"
      style={{ perspective: "1200px" }}
    >
      {/* Layer 1: Diffused radial peach & orange natural light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full opacity-85 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(255, 213, 162, 0.7) 0%, rgba(245, 138, 31, 0.2) 48%, transparent 74%)",
        }}
      />

      {/* Layer 2: Organic 3D R3F backdrop object */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px]">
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
            <div
              aria-hidden="true"
              className="mt-3 h-4 w-48 rounded-full bg-[#41230F]/18 blur-md"
            />
          </div>
        ) : (
          <div className="relative flex flex-col items-center">
            <div className="luxury-glass relative flex h-[270px] w-[235px] flex-col items-center justify-between p-7 sm:h-[312px] sm:w-[272px] sm:p-9">
              <div className="flex w-full items-center justify-between">
                <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#67594D] uppercase">
                  BHUBANESWAR
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#F58A1F]" />
              </div>

              <div className="relative flex h-32 w-32 items-center justify-center rounded-[28px] bg-gradient-to-br from-[#41230F] via-[#2B1508] to-[#1C1009] shadow-[0_20px_40px_rgba(65,35,15,0.28),inset_0_2px_2px_rgba(255,213,162,0.35)] sm:h-36 sm:w-36">
                <span className="font-heading-sans text-5xl font-extrabold tracking-tight text-[#FFFCF8] sm:text-6xl">
                  {identity.monogram}
                </span>
              </div>

              <div className="w-full text-center">
                <p className="font-heading-sans text-sm font-bold text-[#1C1009]">
                  {identity.fullName}
                </p>
                <p className="font-tech-mono mt-0.5 text-[10px] tracking-[0.18em] text-[#67594D] uppercase">
                  {identity.professionalTitle}
                </p>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="mt-4 h-4 w-44 rounded-full bg-[#41230F]/18 blur-md"
            />
          </div>
        )}
      </div>

      {/* Layer 4: Restrained pair of Floating Glass Badges */}
      <FloatingBadge
        className="absolute top-8 left-1 z-20 sm:top-10 sm:left-0"
        style={{
          transform: `translate3d(${(badgeParallaxX * 0.9).toFixed(1)}px, ${(
            badgeParallaxY * 0.9 -
            scrollProgress * 42
          ).toFixed(1)}px, 32px)`,
        }}
      >
        <TechIcon icon="react" className="h-4 w-4" />
        <span className="font-heading-sans font-semibold">React.js</span>
      </FloatingBadge>

      <FloatingBadge
        className="absolute right-0 bottom-16 z-20 sm:right-2 sm:bottom-20"
        style={{
          transform: `translate3d(${(badgeParallaxX * -1.0).toFixed(1)}px, ${(
            badgeParallaxY * -0.9 -
            scrollProgress * 28
          ).toFixed(1)}px, 38px)`,
        }}
      >
        <TechIcon icon="python" className="h-4 w-4" />
        <span className="font-heading-sans font-semibold">Python</span>
      </FloatingBadge>
    </div>
  );
}
