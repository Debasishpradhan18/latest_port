"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, User } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";

interface HeroProps {
  onNavigate: (chapterId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const { identity } = portfolioData;
  const hasPortrait = Boolean(identity.portraitUrl && identity.portraitUrl.trim().length > 0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const revealEls = content.querySelectorAll("[data-hero-reveal]");
      gsap.fromTo(
        revealEls,
        { y: 26, opacity: 0, rotateX: 8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.05,
          stagger: 0.11,
          ease: "power3.out",
          delay: 0.15,
        },
      );

      gsap.fromTo(
        content,
        { scale: 1, z: 0, opacity: 1, y: 0, filter: "blur(0px)" },
        {
          scale: 1.07,
          z: 90,
          y: -48,
          opacity: 0,
          filter: "blur(4px)",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { scale: 1, y: 0, opacity: 1 },
          {
            scale: 1.04,
            y: -32,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      if (scrollHintRef.current) {
        gsap.to(scrollHintRef.current, {
          opacity: 0,
          y: 12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "25% top",
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero introduction"
      className="pointer-events-none perspective-stage relative z-10 flex min-h-[100svh] w-full items-center px-5 pt-24 pb-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-12">
        <div
          ref={contentRef}
          className="pointer-events-auto max-w-2xl will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Small label */}
          <div
            data-hero-reveal
            className="mb-5 flex items-center gap-3"
          >
            <span className="inline-block h-[1px] w-7 bg-[#F5B76B]/75" />
            <span className="font-tech-mono text-[11px] font-medium tracking-[0.28em] text-[#F5B76B]">
              {identity.heroLabel}
            </span>
            <span className="text-xs text-[#94A8BF]/70">序幕</span>
          </div>

          {/* Large heading */}
          <h1
            data-hero-reveal
            className="font-display-serif text-[clamp(3rem,7.8vw,6.25rem)] font-medium leading-[0.94] tracking-[-0.02em] text-[#F2F0EA] drop-shadow-[0_12px_36px_rgba(5,7,13,0.75)]"
          >
            <span className="block">{identity.firstName}</span>
            <span className="block text-[#F2F0EA]/95">{identity.lastName}</span>
          </h1>

          {/* Subtitle */}
          <p
            data-hero-reveal
            className="font-display-serif mt-4 text-2xl italic tracking-wide text-[#F5B76B]/95 sm:text-3xl"
          >
            {identity.title}
          </p>

          {/* Description */}
          <p
            data-hero-reveal
            className="mt-5 max-w-xl text-sm leading-relaxed text-[#94A8BF] sm:text-base sm:leading-7"
          >
            {identity.heroDescription}
          </p>

          {/* Actions */}
          <div
            data-hero-reveal
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => onNavigate("projects")}
              className="group gap-2.5 rounded-full border border-[#F5B76B]/45 bg-[#F5B76B]/14 px-6 py-3 text-sm font-medium text-[#F2F0EA] backdrop-blur-md transition-all duration-300 hover:border-[#F5B76B] hover:bg-[#F5B76B]/24 hover:shadow-[0_0_28px_-6px_rgba(245,183,107,0.45)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 text-[#F5B76B] transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate("about")}
              className="group gap-2.5 rounded-full border border-white/15 bg-[#101827]/45 px-6 py-3 text-sm font-medium text-[#F2F0EA]/90 backdrop-blur-md transition-all duration-300 hover:border-[#F2F0EA]/35 hover:bg-[#101827]/70"
            >
              <User className="h-4 w-4 text-[#94A8BF] transition-colors group-hover:text-[#F5B76B]" />
              <span>About Me</span>
            </MagneticButton>
          </div>
        </div>

        {/* Optional Portrait Slot — hidden until a real portraitUrl is configured */}
        {hasPortrait && identity.portraitUrl && (
          <div
            ref={portraitRef}
            className="pointer-events-auto hidden lg:block"
          >
            <div className="glass-surface overflow-hidden p-2">
              <Image
                src={identity.portraitUrl}
                alt={identity.portraitAlt}
                width={240}
                height={288}
                unoptimized
                className="h-72 w-60 rounded-[14px] object-cover object-center"
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom animated scroll indicator */}
      <div
        ref={scrollHintRef}
        className="pointer-events-auto absolute inset-x-0 bottom-7 flex justify-center"
      >
        <button
          type="button"
          onClick={() => onNavigate("about")}
          aria-label="Scroll to About section"
          className="group flex flex-col items-center gap-2 text-[#94A8BF]/80 transition-colors hover:text-[#F5B76B]"
        >
          <span className="font-tech-mono text-[10px] tracking-[0.28em] uppercase">
            Scroll
          </span>
          <span className="relative flex h-8 w-[1px] items-start justify-center overflow-hidden bg-white/15">
            <span className="h-3 w-full animate-[scrollLine_2s_ease-in-out_infinite] bg-[#F5B76B]" />
          </span>
          <ArrowDown className="h-3 w-3 opacity-70 transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>
      </div>
    </section>
  );
}
