"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData, type SkillCategory } from "@/data/portfolio";
import { GlassCard } from "./GlassCard";
import { MagneticButton } from "./MagneticButton";
import { SkillIcon } from "./SkillIcons";

const CATEGORIES: Array<"All" | SkillCategory> = [
  "All",
  "Programming",
  "Frontend",
  "Backend",
  "Databases",
  "Computer Science",
];

export function SkillsCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    dragging: boolean;
    startX: number;
    moved: boolean;
  }>({ dragging: false, startX: 0, moved: false });
  const wheelCooldownRef = useRef(0);

  const { skills } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<"All" | SkillCategory>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const visibleSkills = useMemo(() => {
    if (selectedCategory === "All") return skills.items;
    return skills.items.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, skills.items]);

  const safeIndex = Math.min(activeIndex, Math.max(0, visibleSkills.length - 1));

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { scale: 0.9, z: -130, y: 40, opacity: 0 },
        {
          scale: 1,
          z: 0,
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "center 55%",
            scrub: 0.75,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const stepCarousel = useCallback(
    (delta: number) => {
      if (visibleSkills.length <= 1) return;
      setActiveIndex((prev) => {
        const next = (prev + delta + visibleSkills.length) % visibleSkills.length;
        return next;
      });
    },
    [visibleSkills.length],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragStateRef.current = {
      dragging: true,
      startX: e.clientX,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.dragging) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
    }
    setDragOffset(Math.max(-140, Math.min(140, dx)));
  };

  const handlePointerUp = () => {
    if (!dragStateRef.current.dragging) return;
    if (dragOffset <= -48) {
      stepCarousel(1);
    } else if (dragOffset >= 48) {
      stepCarousel(-1);
    }
    dragStateRef.current.dragging = false;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 18) return;
    const now = Date.now();
    if (now - wheelCooldownRef.current < 320) return;
    wheelCooldownRef.current = now;
    stepCarousel(e.deltaX > 0 ? 1 : -1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepCarousel(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepCarousel(1);
    }
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Technical skills"
      className="pointer-events-none perspective-stage relative z-10 flex min-h-[100svh] w-full flex-col justify-center px-5 py-24 sm:px-8 lg:px-16"
    >
      <div
        ref={stageRef}
        className="pointer-events-auto mx-auto w-full max-w-6xl will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Header + Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-tech-mono text-[11px] tracking-[0.26em] text-[#F5B76B]">
                03
              </span>
              <span className="h-[1px] w-4 bg-[#F5B76B]/50" />
              <span className="text-xs tracking-widest text-[#94A8BF]">
                {skills.japaneseLabel}
              </span>
            </div>
            <h2 className="font-display-serif mt-2 text-4xl font-medium tracking-tight text-[#F2F0EA] sm:text-5xl">
              {skills.heading}
            </h2>
            <p className="mt-2.5 max-w-lg text-sm text-[#94A8BF]">
              {skills.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="font-tech-mono mr-1 text-xs tracking-widest text-[#94A8BF]">
              {String(safeIndex + 1).padStart(2, "0")} /{" "}
              {String(visibleSkills.length).padStart(2, "0")}
            </span>
            <MagneticButton
              onClick={() => stepCarousel(-1)}
              ariaLabel="Previous skill"
              disabled={visibleSkills.length <= 1}
              className="h-10 w-10 rounded-full border border-white/15 bg-[#101827]/60 text-[#F2F0EA] backdrop-blur-md transition-colors hover:border-[#F5B76B]/50 hover:text-[#F5B76B] disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              onClick={() => stepCarousel(1)}
              ariaLabel="Next skill"
              disabled={visibleSkills.length <= 1}
              className="h-10 w-10 rounded-full border border-white/15 bg-[#101827]/60 text-[#F2F0EA] backdrop-blur-md transition-colors hover:border-[#F5B76B]/50 hover:text-[#F5B76B] disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-7 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(0);
                }}
                className={`rounded-full px-3.5 py-1.5 font-tech-mono text-[11px] tracking-wider transition-all duration-300 ${
                  active
                    ? "border border-[#F5B76B]/55 bg-[#F5B76B]/16 text-[#F5B76B]"
                    : "border border-white/10 bg-[#101827]/40 text-[#94A8BF] hover:border-white/25 hover:text-[#F2F0EA]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Interactive 3D Carousel Stage */}
        <div
          tabIndex={0}
          role="region"
          aria-label="3D skills carousel. Use left and right arrow keys or drag to rotate."
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onWheel={handleWheel}
          className="relative mt-10 h-[330px] w-full select-none touch-pan-y focus:outline-none sm:h-[360px]"
          style={{ perspective: "1350px" }}
        >
          <div
            className="relative flex h-full w-full items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            {visibleSkills.map((skill, idx) => {
              const total = visibleSkills.length;
              let rel = idx - safeIndex;
              if (total > 2) {
                if (rel > total / 2) rel -= total;
                if (rel < -total / 2) rel += total;
              }

              const absRel = Math.abs(rel);
              const isVisible = absRel <= 2;
              const dragShift = dragOffset * 0.45;
              const translateX = rel * 235 + dragShift;
              const translateZ = -absRel * 115 + (absRel === 0 ? 35 : 0);
              const rotateY = Math.max(-34, Math.min(34, -rel * 17));
              const scale = Math.max(0.76, 1 - absRel * 0.11);
              const opacity = !isVisible ? 0 : Math.max(0.28, 1 - absRel * 0.34);

              return (
                <div
                  key={skill.id}
                  onClick={() => {
                    if (!dragStateRef.current.moved && idx !== safeIndex) {
                      setActiveIndex(idx);
                    }
                  }}
                  style={{
                    position: "absolute",
                    width: "min(290px, 78vw)",
                    transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex: 20 - absRel,
                    pointerEvents: isVisible ? "auto" : "none",
                    transition: isDragging
                      ? "opacity 220ms ease"
                      : "transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease",
                  }}
                >
                  <GlassCard
                    tiltIntensity={absRel === 0 ? 8 : 3}
                    accent={absRel === 0 ? "gold" : "vermilion"}
                    className={`h-[268px] cursor-pointer p-6 sm:h-[285px] sm:p-7 ${
                      absRel === 0
                        ? "border-[#F5B76B]/35 shadow-[0_28px_72px_-16px_rgba(0,0,0,0.85),0_0_38px_-14px_rgba(245,183,107,0.28)]"
                        : ""
                    }`}
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-[#05070D]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                          <SkillIcon icon={skill.icon} className="h-8 w-8" />
                        </div>
                        <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#94A8BF]/80">
                          {skill.japaneseTag}
                        </span>
                      </div>

                      <div>
                        <span className="inline-block rounded-full border border-[#F5B76B]/25 bg-[#F5B76B]/10 px-2.5 py-0.5 font-tech-mono text-[10px] tracking-wider text-[#F5B76B]">
                          {skill.category}
                        </span>
                        <h3 className="font-display-serif mt-3 text-2xl font-medium leading-snug text-[#F2F0EA]">
                          {skill.name}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-tech-mono text-[10px] tracking-widest text-[#94A8BF]/75">
                        <span>
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{absRel === 0 ? "ACTIVE" : "SELECT"}</span>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dot Navigation */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {visibleSkills.map((skill, idx) => (
            <button
              key={skill.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Focus ${skill.name}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === safeIndex
                  ? "w-7 bg-[#F5B76B]"
                  : "w-1.5 bg-[#94A8BF]/35 hover:bg-[#F2F0EA]/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
