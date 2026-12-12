"use client";

import { useEffect, useRef } from "react";
import { Download, GraduationCap, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { PremiumButton } from "./PremiumButton";

export function About({ resumeUrl }: { resumeUrl?: string | null }) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  const { about, contact } = portfolioData;
  const resolvedResume =
    resumeUrl?.trim() || contact.links.resume?.trim() || "";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;
    if (!section || !leftPanel || !rightPanel) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftPanel,
        { rotateY: 8, rotateX: 4, y: 36, opacity: 0 },
        {
          rotateY: 0,
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            end: "center 60%",
            scrub: 0.65,
          },
        },
      );

      gsap.fromTo(
        rightPanel,
        { rotateY: -8, rotateX: 4, y: 54, opacity: 0 },
        {
          rotateY: 0,
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            end: "center 55%",
            scrub: 0.65,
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
      className="relative px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      style={{ perspective: "1400px" }}
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Section Header + Intro */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-tech-mono text-xs font-semibold tracking-[0.22em] text-[#67594D] uppercase">
              {about.label}
            </span>
            <h2 className="font-heading-sans mt-3 text-[clamp(2.65rem,4.7vw,4.5rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#1C1009]">
              <span className="block">{about.headingTop}</span>
              <span className="text-espresso-orange-gradient block pb-1">
                {about.headingAccent}
              </span>
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-[clamp(1rem,1.1vw,1.15rem)] leading-[1.65] text-[#67594D]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Asymmetrical Contrasting Panels */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Panel 1: Warm Cream Recessed Soft UI */}
          <div
            ref={leftPanelRef}
            className="soft-recessed rounded-[28px] p-8 sm:p-10 lg:col-span-5 will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFFCF8] text-[#41230F] shadow-[0_8px_18px_rgba(65,35,15,0.08)]">
                <GraduationCap className="h-5 w-5 text-[#F58A1F]" />
              </span>
              <span className="font-tech-mono text-[11px] font-medium tracking-[0.2em] text-[#67594D] uppercase">
                Profile
              </span>
            </div>

            <h3 className="font-heading-sans mt-7 text-2xl font-bold tracking-tight text-[#1C1009] sm:text-3xl">
              {about.backgroundPanel.title}
            </h3>

            <ul className="mt-6 divide-y divide-[#41230F]/10 border-t border-[#41230F]/10">
              {about.backgroundPanel.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 py-4 text-base font-medium text-[#1C1009]"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#F58A1F]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {resolvedResume && (
              <div className="mt-6 pt-2">
                <PremiumButton
                  variant="primary"
                  href={resolvedResume}
                  download="Debasish_Pradhan_Resume.pdf"
                  className="w-full sm:w-auto"
                >
                  <span className="inline-flex items-center gap-2">
                    <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                    <span>Download Resume</span>
                  </span>
                </PremiumButton>
              </div>
            )}
          </div>

          {/* Panel 2: Deep Chocolate Gradient with Warm Orange Glow */}
          <div
            ref={rightPanelRef}
            className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2B1508] via-[#41230F] to-[#1C1009] p-8 text-[#FFFCF8] shadow-[0_28px_60px_rgba(28,16,9,0.22),inset_0_1px_1px_rgba(255,213,162,0.28)] sm:p-10 lg:col-span-7 will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Warm orange ambient light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full opacity-55 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(245, 138, 31, 0.55) 0%, rgba(255, 213, 162, 0.14) 55%, transparent 75%)",
              }}
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
                <Sparkles className="h-5 w-5 text-[#FFD5A2]" />
              </span>
              <span className="font-tech-mono text-[11px] tracking-[0.2em] text-[#FFD5A2]/80 uppercase">
                Focus Areas
              </span>
            </div>

            <h3 className="font-heading-sans relative z-10 mt-7 text-2xl font-bold tracking-tight text-[#FFFCF8] sm:text-3xl">
              {about.enjoyPanel.title}
            </h3>

            <div className="relative z-10 mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {about.enjoyPanel.items.map((item, idx) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/12 bg-white/[0.06] px-5 py-4 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.14)] transition-transform duration-300 hover:-translate-y-0.5 hover:border-[#FFD5A2]/35"
                >
                  <span className="font-tech-mono text-[10px] tracking-[0.2em] text-[#F58A1F]">
                    0{idx + 1}
                  </span>
                  <p className="mt-1.5 text-base font-medium text-[#FFFCF8]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
