"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Cpu, Download, Terminal } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { PortraitScene } from "./PortraitScene";
import { PremiumButton } from "./PremiumButton";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function Hero({ resumeUrl }: { resumeUrl?: string | null }) {
  const sectionRef = useRef<HTMLElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { identity, contact } = portfolioData;
  const { scrollTo } = useSmoothScroll();
  const resolvedResume =
    resumeUrl?.trim() || contact.links.resume?.trim() || "";

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    sectionRef.current.style.setProperty("--hero-gx", `${x.toFixed(1)}%`);
    sectionRef.current.style.setProperty("--hero-gy", `${y.toFixed(1)}%`);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const textCol = textColRef.current;
    if (!section || !textCol) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const revealItems = textCol.querySelectorAll("[data-hero-stagger]");
      gsap.fromTo(
        revealItems,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.08,
        },
      );

      gsap.fromTo(
        textCol,
        { y: 0, opacity: 1, scale: 1 },
        {
          y: -36,
          opacity: 0.25,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              setScrollProgress(self.progress);
            },
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const focusLabels = [
    { label: "Web Development", Icon: Code2 },
    { label: "Problem Solving", Icon: Terminal },
    { label: "Computer Science", Icon: Cpu },
  ];

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handleHeroPointerMove}
      aria-label="Introduction"
      className="relative overflow-hidden px-4 pt-26 pb-10 sm:px-6 sm:pt-30 sm:pb-14 lg:px-8 lg:pt-34 lg:pb-16"
    >
      {/* Subtle interactive background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(65, 35, 15, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(65, 35, 15, 0.055) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(64% 62% at var(--hero-gx, 42%) var(--hero-gy, 46%), black 20%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(64% 62% at var(--hero-gx, 42%) var(--hero-gy, 46%), black 20%, transparent 82%)",
        }}
      />

      {/* Subtle radial warm peach/orange diffused background light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 213, 162, 0.72) 0%, rgba(245, 138, 31, 0.14) 52%, transparent 74%)",
        }}
      />

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN (Desktop) / SECOND (Mobile): Layered 3D Portrait Composition */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <PortraitScene scrollProgress={scrollProgress} />
        </div>

        {/* RIGHT COLUMN (Desktop) / FIRST (Mobile): Editorial Introduction */}
        <div
          ref={textColRef}
          className="order-1 lg:order-2 lg:col-span-7 lg:pl-6 will-change-transform"
        >
          {/* Elevated pill badge */}
          <div data-hero-stagger className="mb-6">
            <span className="soft-raised inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-tech-mono text-[11px] font-medium tracking-[0.18em] text-[#41230F] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#F58A1F]" />
              {identity.heroBadge}
            </span>
          </div>

          {/* Main Heading */}
          <h1
            data-hero-stagger
            className="font-heading-sans text-[clamp(2.85rem,6.3vw,6.25rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-[#1C1009]"
          >
            <span className="block">Hey, I&apos;m</span>
            <span className="block">Debasish</span>
            <span className="text-espresso-orange-gradient block pb-1">
              Pradhan.
            </span>
          </h1>

          {/* Professional Introduction */}
          <p
            data-hero-stagger
            className="mt-5 max-w-xl text-[clamp(1rem,1.2vw,1.22rem)] leading-[1.65] text-[#67594D]"
          >
            {identity.heroIntro}
          </p>

          {/* Tactile Buttons */}
          <div
            data-hero-stagger
            className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <PremiumButton
              variant="primary"
              showArrow
              onClick={() => scrollTo("#projects", 0)}
              className="w-full sm:w-auto"
            >
              Explore My Work
            </PremiumButton>

            <PremiumButton
              variant="secondary"
              onClick={() => scrollTo("#contact", -88)}
              className="w-full sm:w-auto"
            >
              Let&apos;s Connect
            </PremiumButton>

            {resolvedResume && (
              <PremiumButton
                variant="secondary"
                href={resolvedResume}
                download="Debasish_Pradhan_Resume.pdf"
                className="w-full sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  <Download className="h-4 w-4 text-[#F58A1F] transition-transform duration-300 group-hover:translate-y-0.5" />
                  <span>Download Resume</span>
                </span>
              </PremiumButton>
            )}
          </div>

          {/* Minimal Icon Labels */}
          <div
            data-hero-stagger
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#41230F]/10 pt-5"
          >
            {focusLabels.map(({ label, Icon }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#67594D] sm:text-sm"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3EDE4] text-[#41230F] shadow-[inset_0_1px_2px_rgba(65,35,15,0.08)]">
                  <Icon className="h-3.5 w-3.5 text-[#F58A1F]" />
                </span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
