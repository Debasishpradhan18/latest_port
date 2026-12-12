"use client";

import { useEffect, useRef, useState } from "react";
import { Layers } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData, type JourneyStep } from "@/data/portfolio";
import { TechIcon } from "./TechIcon";

function JourneyIcon({ icon }: { icon: JourneyStep["icon"] }) {
  if (icon === "fullstack") {
    return <Layers className="h-5 w-5 text-[#F58A1F]" aria-hidden="true" />;
  }
  return <TechIcon icon={icon} className="h-5 w-5" />;
}

export function DevelopmentJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackLineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const { journey } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const line = trackLineRef.current;
    const cardsContainer = cardsRef.current;
    if (!section || !line || !cardsContainer) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      line.style.transform = "scaleY(1)";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: cardsContainer,
            start: "top 72%",
            end: "bottom 65%",
            scrub: 0.55,
            onUpdate: (self) => {
              const idx = Math.min(
                journey.steps.length - 1,
                Math.max(
                  0,
                  Math.floor(self.progress * journey.steps.length),
                ),
              );
              setActiveIndex(idx);
            },
          },
        },
      );

      const items = cardsContainer.querySelectorAll("[data-journey-card]");
      items.forEach((item, index) => {
        gsap.fromTo(
          item,
          {
            y: 28,
            x: index % 2 === 0 ? -18 : 18,
            opacity: 0,
          },
          {
            y: 0,
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 84%",
              once: true,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, [journey.steps.length]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-label="Development journey"
      className="relative px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-tech-mono text-xs font-semibold tracking-[0.22em] text-[#67594D] uppercase">
            {journey.label}
          </span>
          <h2 className="font-heading-sans mt-3 text-[clamp(2.5rem,4.5vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#1C1009]">
            <span className="block">{journey.headingTop}</span>
            <span className="text-espresso-orange-gradient block pb-1">
              {journey.headingAccent}
            </span>
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#67594D]">
            {journey.subtitle}
          </p>
        </div>

        {/* Vertical Timeline */}
        <div ref={cardsRef} className="relative mt-14">
          {/* Static background spine */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-6 w-[2px] rounded-full bg-[#41230F]/10 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-driven animated progress spine */}
          <div
            ref={trackLineRef}
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-6 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#41230F] via-[#F58A1F] to-[#FFD5A2] will-change-transform md:left-1/2 md:-translate-x-1/2"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="space-y-8 md:space-y-10">
            {journey.steps.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              const isActive = idx <= activeIndex;

              return (
                <div
                  key={step.id}
                  data-journey-card
                  className="relative grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-12"
                >
                  {/* Timeline Node Marker */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Highlight ${step.title}`}
                    className={`absolute top-7 left-6 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border transition-all duration-300 md:top-1/2 md:left-1/2 md:-translate-y-1/2 ${
                      isActive
                        ? "scale-105 border-[#FFA743] bg-gradient-to-b from-[#41230F] to-[#1C1009] text-[#FFFCF8] shadow-[0_8px_20px_rgba(245,138,31,0.35)]"
                        : "border-white/90 bg-[#FFFCF8] text-[#67594D] shadow-md"
                    }`}
                  >
                    <span className="font-tech-mono text-[10px] font-bold">
                      {step.stepNumber}
                    </span>
                  </button>

                  {/* Left or Right Alternating Card */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft ? "md:pr-10" : "md:col-start-2 md:pl-10"
                    }`}
                  >
                    <div
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`group rounded-[26px] p-6 transition-all duration-300 sm:p-7 ${
                        idx === activeIndex
                          ? "luxury-glass border-[#FFD5A2] shadow-[0_24px_54px_rgba(65,35,15,0.12),inset_0_1px_1px_rgba(255,255,255,0.95)]"
                          : "soft-raised hover:-translate-y-1"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2.5">
                          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F3EDE4] shadow-[inset_0_1px_2px_rgba(65,35,15,0.08)]">
                            <JourneyIcon icon={step.icon} />
                          </span>
                          <span className="font-tech-mono text-[11px] font-semibold tracking-[0.18em] text-[#C85C0B] uppercase">
                            {step.subtitle}
                          </span>
                        </span>
                        <span className="font-tech-mono text-xs font-semibold text-[#67594D]/75">
                          {step.stepNumber}
                        </span>
                      </div>

                      <h3 className="font-heading-sans mt-4 text-xl font-extrabold tracking-tight text-[#1C1009] sm:text-2xl">
                        {step.title}
                      </h3>

                      <p className="mt-2 text-sm leading-[1.65] text-[#67594D] sm:text-[15px]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
