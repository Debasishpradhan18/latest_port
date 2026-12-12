"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";

const ContrastSculptureCanvas = dynamic(
  () => import("./ContrastSculptureCanvas"),
  {
    ssr: false,
    loading: () => null,
  },
);

class ContrastWebGLBoundary extends Component<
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

export function DarkContrastSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const interactive = useInteractiveMotion();
  const [inView, setInView] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const { contrastBanner } = portfolioData;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const textEl = textRef.current;
    if (!section || !textEl) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textEl,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            end: "center 58%",
            scrub: 0.65,
            onUpdate: (self) => setScrollProgress(self.progress),
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const fallbackTorus = (
    <div
      aria-hidden="true"
      className="h-44 w-44 rounded-full border-[18px] border-[#F58A1F]/80 bg-gradient-to-br from-[#FFD5A2]/40 to-transparent shadow-[0_0_80px_rgba(245,138,31,0.45)] animate-[softFloat_6s_ease-in-out_infinite]"
    />
  );

  return (
    <section
      aria-label="Engineering mindset"
      ref={sectionRef}
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div
        onPointerMove={(e) => {
          if (!interactive) return;
          const rect = e.currentTarget.getBoundingClientRect();
          setPointer({
            x: ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2,
            y: ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2,
          });
        }}
        onPointerLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1C1009] via-[#2F180A] to-[#41230F] px-7 py-12 text-[#FFFCF8] shadow-[0_32px_70px_rgba(28,16,9,0.24),inset_0_1px_1px_rgba(255,213,162,0.25)] sm:rounded-[40px] sm:px-14 sm:py-18"
      >
        {/* Diffused amber illumination */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-8 h-80 w-80 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(245, 138, 31, 0.6) 0%, rgba(255, 213, 162, 0.14) 55%, transparent 78%)",
          }}
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div ref={textRef} className="lg:col-span-7">
            <h2 className="font-heading-sans text-[clamp(2.5rem,4.6vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#FFFCF8]">
              <span className="block">{contrastBanner.headingTop}</span>
              <span className="block text-[#F58A1F]">
                {contrastBanner.headingAccent}
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-[clamp(1rem,1.2vw,1.2rem)] leading-[1.65] text-[#FFD5A2]/90">
              {contrastBanner.statement}
            </p>
          </div>

          <div className="flex items-center justify-center lg:col-span-5">
            <div className="flex h-[240px] w-[240px] items-center justify-center sm:h-[280px] sm:w-[280px]">
              <ContrastWebGLBoundary fallback={fallbackTorus}>
                <ContrastSculptureCanvas
                  active={inView && interactive}
                  pointer={pointer}
                  scrollProgress={scrollProgress}
                />
              </ContrastWebGLBoundary>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
