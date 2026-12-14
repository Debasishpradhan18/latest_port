"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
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

  // Spring-damped mouse interpolation for layered parallax
  useEffect(() => {
    if (!interactive) return;

    let targetX = 0;
    let targetY = 0;
    let posX = 0;
    let posY = 0;
    let velX = 0;
    let velY = 0;
    let rafId = 0;

    const stiffness = 0.085;
    const damping = 0.74;

    const tick = () => {
      velX = (velX + (targetX - posX) * stiffness) * damping;
      velY = (velY + (targetY - posY) * stiffness) * damping;
      posX += velX;
      posY += velY;

      setPointer((prev) => {
        if (
          Math.abs(prev.x - posX) < 0.0015 &&
          Math.abs(prev.y - posY) < 0.0015
        ) {
          return prev;
        }
        return { x: posX, y: posY };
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

  // Exact independent layer parallax amplitudes (max rotation <= 4deg)
  const glowParallaxX = interactive ? pointer.x * 2 : 0;
  const glowParallaxY = interactive ? pointer.y * 2 : 0;

  const ringParallaxX = interactive ? pointer.x * 10 : 0;
  const ringParallaxY = interactive ? pointer.y * 10 : 0;

  const portraitParallaxX = interactive ? pointer.x * 5 : 0;
  const portraitParallaxY = interactive ? pointer.y * 5 : 0;
  const portraitTiltX = interactive ? -pointer.y * 3.2 : 0;
  const portraitTiltY = interactive ? pointer.x * 4 : 0;
  const portraitScrollY = -scrollProgress * 26;

  const badgeParallaxX = interactive ? pointer.x * 15 : 0;
  const badgeParallaxY = interactive ? pointer.y * 15 : 0;

  const fallbackOrb = (
    <div
      aria-hidden="true"
      className="h-72 w-72 rounded-full border border-[#D8B58B]/60 shadow-[0_20px_50px_rgba(216,181,139,0.22)] sm:h-88 sm:w-88"
    />
  );

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex w-full max-w-[460px] items-center justify-center py-6 sm:py-8 lg:max-w-[500px]"
      style={{ perspective: "1200px" }}
    >
      {/* Layer 1: Subtle warm ambient lighting behind portrait (2px parallax) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full opacity-85 blur-3xl will-change-transform"
        style={{
          transform: `translate3d(${glowParallaxX.toFixed(1)}px, ${glowParallaxY.toFixed(1)}px, 0)`,
          background:
            "radial-gradient(circle at 50% 48%, rgba(255, 213, 162, 0.56) 0%, rgba(216, 181, 139, 0.24) 46%, rgba(245, 138, 31, 0.08) 65%, transparent 78%)",
        }}
      />

      {/* Layer 2: Brushed champagne-gold 3D orbital ring backdrop (10px parallax) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        style={{
          transform: `translate3d(${ringParallaxX.toFixed(1)}px, ${ringParallaxY.toFixed(1)}px, 0)`,
        }}
      >
        <div className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] lg:h-[440px] lg:w-[440px]">
          <WebGLBoundary fallback={fallbackOrb}>
            <HeroBackdropCanvas
              pointer={pointer}
              scrollProgress={scrollProgress}
              active={inView && interactive}
            />
          </WebGLBoundary>
        </div>
      </div>

      {/* Layer 3: Portrait + Badges assembly (Portrait 5px parallax, max 4deg tilt) */}
      <div data-hero-portrait className="relative z-10 flex flex-col items-center">
        <div
          className="relative will-change-transform"
          style={{
            transform: `translate3d(${portraitParallaxX.toFixed(1)}px, ${(
              portraitParallaxY + portraitScrollY
            ).toFixed(1)}px, 0) rotateX(${portraitTiltX.toFixed(
              2,
            )}deg) rotateY(${portraitTiltY.toFixed(2)}deg)`,
          }}
        >
          {hasPortrait && identity.portraitUrl ? (
            <div className="relative rounded-[30px] border border-[#FFFCF8]/95 bg-[#FFFCF8]/94 p-2 shadow-[0_22px_50px_rgba(65,35,15,0.13),0_6px_16px_rgba(216,181,139,0.2),inset_0_1px_1px_rgba(255,255,255,0.95)] sm:p-[9px]">
              <div className="relative h-[284px] w-[242px] overflow-hidden rounded-[22px] sm:h-[346px] sm:w-[296px] lg:h-[clamp(310px,43dvh,380px)] lg:w-[clamp(264px,36dvh,324px)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={identity.portraitUrl}
                  alt={identity.portraitAlt}
                  width={1024}
                  height={1024}
                  decoding="sync"
                  fetchPriority="high"
                  onError={() => setImgFailed(true)}
                  className="block h-full w-full object-cover object-top"
                />
                {/* Subtle warm ambient studio glaze */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 12%, rgba(255,213,162,0.08) 0%, transparent 52%), linear-gradient(180deg, transparent 78%, rgba(65,35,15,0.08) 100%)",
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="luxury-glass relative flex h-[280px] w-[240px] flex-col items-center justify-between p-7 sm:h-[328px] sm:w-[280px] sm:p-9">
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
          )}

          {/* Layer 4: Technology badges positioned clear of face (15px parallax + 5-7s float) */}
          <div
            data-hero-badge
            className="pointer-events-none absolute -top-3 -left-4 z-20 sm:-top-3.5 sm:-left-7"
            style={{
              transform: `translate3d(${(badgeParallaxX * 0.95).toFixed(1)}px, ${(
                badgeParallaxY * 0.95 -
                scrollProgress * 32
              ).toFixed(1)}px, 36px)`,
            }}
          >
            <FloatingBadge className="pointer-events-auto hero-badge-float-a">
              <TechIcon icon="react" className="h-4 w-4 shrink-0" />
              <span className="font-heading-sans font-semibold">React.js</span>
            </FloatingBadge>
          </div>

          <div
            data-hero-badge
            className="pointer-events-none absolute right-[-14px] bottom-5 z-20 sm:-right-7 sm:bottom-6"
            style={{
              transform: `translate3d(${(badgeParallaxX * -1.0).toFixed(1)}px, ${(
                badgeParallaxY * -0.95 -
                scrollProgress * 22
              ).toFixed(1)}px, 40px)`,
            }}
          >
            <FloatingBadge className="pointer-events-auto hero-badge-float-b">
              <TechIcon icon="python" className="h-4 w-4 shrink-0" />
              <span className="font-heading-sans font-semibold">Python</span>
            </FloatingBadge>
          </div>
        </div>

        {/* Soft realistic elliptical contact shadow */}
        <div
          aria-hidden="true"
          className="mt-5 h-3.5 w-48 rounded-[100%] blur-[6px] sm:w-56"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(65,35,15,0.26) 0%, rgba(65,35,15,0.08) 58%, transparent 82%)",
          }}
        />
      </div>
    </div>
  );
}
