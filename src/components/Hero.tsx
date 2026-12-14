"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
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
      // Coordinated homepage entrance completing cleanly within ~1.2 seconds
      const portraitEl = section.querySelector("[data-hero-portrait]");
      const badgePillEl = textCol.querySelector("[data-hero-badge-pill]");
      const headingLines = textCol.querySelectorAll("[data-hero-line]");
      const introEl = textCol.querySelector("[data-hero-intro]");
      const ctaEls = textCol.querySelectorAll("[data-hero-cta]");
      const metaEl = textCol.querySelector("[data-hero-meta]");
      const floatingBadges = section.querySelectorAll("[data-hero-badge]");

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (portraitEl) {
        tl.fromTo(
          portraitEl,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.62, clearProps: "transform" },
          0.06,
        );
      }

      if (badgePillEl) {
        tl.fromTo(
          badgePillEl,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.46 },
          0.12,
        );
      }

      if (headingLines.length > 0) {
        tl.fromTo(
          headingLines,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.54, stagger: 0.085 },
          0.18,
        );
      }

      if (introEl) {
        tl.fromTo(
          introEl,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48 },
          0.46,
        );
      }

      if (ctaEls.length > 0) {
        tl.fromTo(
          ctaEls,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.09 },
          0.58,
        );
      }

      if (metaEl) {
        tl.fromTo(
          metaEl,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4 },
          0.7,
        );
      }

      if (floatingBadges.length > 0) {
        tl.fromTo(
          floatingBadges,
          { y: 10, scale: 0.92, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.44, stagger: 0.1 },
          0.72,
        );
      }

      gsap.fromTo(
        textCol,
        { y: 0, opacity: 1, scale: 1 },
        {
          y: -32,
          opacity: 0.25,
          scale: 0.97,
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

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handleHeroPointerMove}
      aria-label="Introduction"
      className="relative flex min-h-[100dvh] items-center overflow-x-clip px-4 pt-[clamp(86px,11dvh,114px)] pb-[clamp(24px,4dvh,48px)] sm:px-6 lg:px-8"
    >
      {/* Clean interactive background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(65, 35, 15, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(65, 35, 15, 0.045) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
          maskImage:
            "radial-gradient(60% 60% at var(--hero-gx, 36%) var(--hero-gy, 48%), black 15%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(60% 60% at var(--hero-gx, 36%) var(--hero-gy, 48%), black 15%, transparent 80%)",
        }}
      />

      {/* Restrained warm studio lighting behind content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] h-[480px] w-[480px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 213, 162, 0.58) 0%, rgba(216, 181, 139, 0.16) 52%, transparent 74%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[45fr_55fr] lg:gap-10 xl:gap-14">
        {/* LEFT COLUMN (45% Desktop / Second on Mobile): 3D Portrait Composition */}
        <div className="order-2 lg:order-1">
          <PortraitScene scrollProgress={scrollProgress} />
        </div>

        {/* RIGHT COLUMN (55% Desktop / First on Mobile): Editorial Introduction */}
        <div
          ref={textColRef}
          className="order-1 will-change-transform lg:order-2 lg:pl-4 xl:pl-8"
        >
          <div data-hero-badge-pill className="mb-4 sm:mb-5">
            <span className="soft-raised inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-tech-mono text-[11px] font-medium tracking-[0.18em] text-[#41230F] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#F58A1F]" />
              {identity.heroBadge}
            </span>
          </div>

          <h1 className="font-heading-sans text-[clamp(3.2rem,6.5vw,7rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-[#1C1009]">
            <span data-hero-line className="block">
              Hey, I&apos;m
            </span>
            <span data-hero-line className="block">
              Debasish
            </span>
            <span
              data-hero-line
              className="text-espresso-orange-gradient block pb-1.5 pr-1"
            >
              Pradhan.
            </span>
          </h1>

          <p
            data-hero-intro
            className="mt-4 max-w-[540px] text-[clamp(0.98rem,1.2vw,1.16rem)] leading-[1.68] text-[#5C4E42] sm:mt-5"
          >
            {identity.heroIntro}
          </p>

          <div className="mt-6 flex flex-col gap-3.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
            <div data-hero-cta className="w-full sm:w-auto">
              <PremiumButton
                variant="primary"
                showArrow
                onClick={() => scrollTo("#projects", 0)}
                className="w-full sm:w-auto"
              >
                Explore My Work
              </PremiumButton>
            </div>

            {resolvedResume ? (
              <div data-hero-cta className="w-full sm:w-auto">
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
              </div>
            ) : (
              <div data-hero-cta className="w-full sm:w-auto">
                <PremiumButton
                  variant="secondary"
                  onClick={() => scrollTo("#contact", -88)}
                  className="w-full sm:w-auto"
                >
                  Let&apos;s Connect
                </PremiumButton>
              </div>
            )}
          </div>

          <p
            data-hero-meta
            className="mt-7 border-t border-[#41230F]/10 pt-4 font-tech-mono text-xs tracking-[0.14em] text-[#67594D] uppercase sm:mt-8 sm:pt-5"
          >
            Web Development · Backend &amp; Databases · Problem Solving
          </p>
        </div>
      </div>
    </section>
  );
}
