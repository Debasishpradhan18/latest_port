"use client";

import { useEffect, useRef } from "react";
import { Download } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { PremiumButton } from "./PremiumButton";

export function About({ resumeUrl }: { resumeUrl?: string | null }) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const ledgerRef = useRef<HTMLDivElement>(null);

  const { about, contact } = portfolioData;
  const resolvedResume =
    resumeUrl?.trim() || contact.links.resume?.trim() || "";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const textEl = textRef.current;
    const ledgerEl = ledgerRef.current;
    if (!section || !textEl || !ledgerEl) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textEl,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "center 60%",
            scrub: 0.65,
          },
        },
      );

      gsap.fromTo(
        ledgerEl,
        { y: 40, rotateY: -6, opacity: 0 },
        {
          y: 0,
          rotateY: 0,
          opacity: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            end: "center 56%",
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
      className="relative px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
      style={{ perspective: "1400px" }}
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Editorial Column */}
        <div ref={textRef} className="lg:col-span-7">
          <span className="font-tech-mono text-xs font-semibold tracking-[0.22em] text-[#67594D] uppercase">
            {about.label}
          </span>

          <h2 className="font-heading-sans mt-3 text-[clamp(2.5rem,4.5vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#1C1009]">
            <span className="block">{about.headingTop}</span>
            <span className="text-espresso-orange-gradient block pb-1">
              {about.headingAccent}
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-[clamp(1.02rem,1.2vw,1.22rem)] leading-[1.72] text-[#67594D]">
            {about.bio}
          </p>

          {resolvedResume && (
            <div className="mt-8">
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

        {/* Right Contrasting Deep-Espresso Ledger */}
        <div
          ref={ledgerRef}
          className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2B1508] via-[#3A1E0C] to-[#1C1009] p-8 text-[#FFFCF8] shadow-[0_28px_60px_rgba(28,16,9,0.22),inset_0_1px_1px_rgba(255,213,162,0.24)] sm:p-10 lg:col-span-5 will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-60 w-60 rounded-full opacity-45 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(245, 138, 31, 0.55) 0%, transparent 72%)",
            }}
          />

          <dl className="relative z-10 divide-y divide-white/12">
            {about.details.map((row) => (
              <div key={row.label} className="py-5 first:pt-0 last:pb-0">
                <dt className="font-tech-mono text-[10px] font-medium tracking-[0.2em] text-[#FFD5A2]/75 uppercase">
                  {row.label}
                </dt>
                <dd className="font-heading-sans mt-1.5 text-lg font-bold tracking-tight text-[#FFFCF8] sm:text-xl">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
