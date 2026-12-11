"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { GlassCard } from "./GlassCard";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);

  const { about } = portfolioData;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const cardWrap = cardWrapRef.current;
    if (!section || !cardWrap) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardWrap,
        {
          x: -56,
          z: -110,
          rotateY: 16,
          rotateX: 4,
          opacity: 0,
        },
        {
          x: 0,
          z: 0,
          rotateY: 0,
          rotateX: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "center 52%",
            scrub: 0.75,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Debasish Pradhan"
      className="pointer-events-none perspective-stage relative z-10 flex min-h-[100svh] w-full items-center px-5 py-24 sm:px-8 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center lg:grid-cols-12">
        <div
          ref={cardWrapRef}
          className="pointer-events-auto lg:col-span-6 will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          <GlassCard className="p-7 sm:p-10" tiltIntensity={5}>
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-tech-mono text-[11px] tracking-[0.26em] text-[#F5B76B]">
                    02
                  </span>
                  <span className="h-[1px] w-4 bg-[#F5B76B]/50" />
                  <span className="text-xs tracking-widest text-[#94A8BF]">
                    {about.japaneseLabel}
                  </span>
                </div>
                <h2 className="font-display-serif mt-2 text-3xl font-medium tracking-tight text-[#F2F0EA] sm:text-4xl">
                  {about.heading}
                </h2>
              </div>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-[#C94B3C]/45 bg-[#C94B3C]/10 font-seal-serif text-xs text-[#C94B3C]"
              >
                志
              </span>
            </div>

            <div className="space-y-4 text-sm leading-7 text-[#F2F0EA]/85 sm:text-[15px]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-[#F2F0EA]/85">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-8 divide-y divide-white/10 border-t border-white/10">
              {about.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 py-3.5 text-xs sm:text-sm"
                >
                  <dt className="font-tech-mono tracking-wider text-[#94A8BF] uppercase">
                    {row.label}
                  </dt>
                  <dd className="font-medium text-[#F2F0EA]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </GlassCard>
        </div>

        {/* Right space intentionally left clear so the Temple Night scene remains focal */}
        <div className="hidden lg:col-span-6 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}
