"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { portfolioData, type SkillItem } from "@/data/portfolio";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";
import { SkillsFilter, type FilterTab } from "./SkillsFilter";
import { TechIcon } from "./TechIcon";

const SkillsSculptureCanvas = dynamic(() => import("./SkillsSculptureCanvas"), {
  ssr: false,
  loading: () => null,
});

class SculptureErrorBoundary extends Component<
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

const ORBIT_COORDS: Array<{ top: string; left: string }> = [
  { top: "11%", left: "50%" },
  { top: "23%", left: "82%" },
  { top: "50%", left: "86%" },
  { top: "71%", left: "71%" },
  { top: "71%", left: "29%" },
  { top: "50%", left: "14%" },
  { top: "23%", left: "18%" },
];

export function SkillsScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const interactive = useInteractiveMotion();

  const { skills } = portfolioData;
  const [filter, setFilter] = useState<FilterTab>("All");
  const [selectedSkillId, setSelectedSkillId] = useState<string>(
    skills.items[0]?.id ?? "python",
  );
  const [inView, setInView] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const filteredSkills = useMemo(() => {
    if (filter === "All") return skills.items;
    return skills.items.filter((item) => item.category === filter);
  }, [filter, skills.items]);

  const activeSkill: SkillItem =
    filteredSkills.find((s) => s.id === selectedSkillId) ??
    filteredSkills[0] ??
    skills.items[0];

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

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handleFilterChange = (tab: FilterTab) => {
    setFilter(tab);
    const matching =
      tab === "All"
        ? skills.items
        : skills.items.filter((s) => s.category === tab);
    if (matching.length > 0 && !matching.some((s) => s.id === selectedSkillId)) {
      setSelectedSkillId(matching[0].id);
    }
  };

  const cssSculptureFallback = (
    <div
      aria-hidden="true"
      className="h-44 w-44 rounded-[36%] bg-gradient-to-br from-[#FFD5A2] via-[#F58A1F]/80 to-[#41230F]/55 shadow-[0_24px_50px_rgba(245,138,31,0.3)] animate-[softFloat_6s_ease-in-out_infinite]"
    />
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Technical skills showcase"
      className="relative px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      {/* Subtle radial peach glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 213, 162, 0.7) 0%, rgba(245, 138, 31, 0.14) 55%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px]">
        {/* Header + Segmented Filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-tech-mono text-xs font-semibold tracking-[0.22em] text-[#67594D] uppercase">
              {skills.label}
            </span>
            <h2 className="font-heading-sans mt-3 text-[clamp(2.65rem,4.7vw,4.5rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#1C1009]">
              <span className="block">{skills.headingTop}</span>
              <span className="text-espresso-orange-gradient block pb-1">
                {skills.headingBottom}
              </span>
            </h2>
            <p className="mt-3 max-w-lg text-base leading-[1.65] text-[#67594D]">
              {skills.subtitle}
            </p>
          </div>

          <SkillsFilter selected={filter} onSelect={handleFilterChange} />
        </div>

        {/* Interactive Orbital 3D Stage (Desktop/Tablet) */}
        <div
          onPointerMove={handleStagePointerMove}
          onPointerLeave={() => setPointer({ x: 0, y: 0 })}
          className="relative mt-12 hidden min-h-[600px] items-center justify-center rounded-[36px] border border-white/80 bg-[#FAF6EF]/65 pb-16 shadow-[0_24px_60px_rgba(65,35,15,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] md:flex"
        >
          {/* Decorative orbital rings */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 540"
            className="pointer-events-none absolute inset-0 h-full w-full -translate-y-4"
          >
            <ellipse
              cx="400"
              cy="255"
              rx="310"
              ry="185"
              fill="none"
              stroke="rgba(65, 35, 15, 0.11)"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
            <ellipse
              cx="400"
              cy="255"
              rx="220"
              ry="130"
              fill="none"
              stroke="rgba(245, 138, 31, 0.22)"
              strokeWidth="1"
            />
          </svg>

          {/* Central Translucent Amber 3D Sculpture */}
          <div className="pointer-events-none relative z-10 flex h-[300px] w-[300px] -translate-y-4 items-center justify-center">
            <SculptureErrorBoundary fallback={cssSculptureFallback}>
              <SkillsSculptureCanvas
                active={inView && interactive}
                pointer={pointer}
              />
            </SculptureErrorBoundary>
          </div>

          {/* Orbital Technology Nodes */}
          {skills.items.map((skill, idx) => {
            const coords = ORBIT_COORDS[idx % ORBIT_COORDS.length];
            const matchesFilter =
              filter === "All" || skill.category === filter;
            const isSelected = activeSkill?.id === skill.id;

            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setSelectedSkillId(skill.id)}
                aria-pressed={isSelected}
                style={{ top: coords.top, left: coords.left }}
                className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5 rounded-full px-4 py-2.5 transition-all duration-300 ${
                  isSelected
                    ? "scale-105 bg-gradient-to-b from-[#41230F] to-[#1C1009] text-[#FFFCF8] shadow-[0_18px_36px_rgba(28,16,9,0.28),inset_0_1px_1px_rgba(255,213,162,0.35)]"
                    : "luxury-glass text-[#1C1009] hover:-translate-y-1 hover:scale-105"
                } ${matchesFilter ? "opacity-100" : "opacity-35"}`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full ${
                    isSelected ? "bg-[#FFFCF8]" : "bg-[#F3EDE4]"
                  }`}
                >
                  <TechIcon icon={skill.icon} className="h-4 w-4" />
                </span>
                <span className="font-heading-sans whitespace-nowrap text-xs font-bold sm:text-sm">
                  {skill.name}
                </span>
              </button>
            );
          })}

          {/* Floating Glass Selected Technology Info Panel */}
          {activeSkill && (
            <div
              aria-live="polite"
              className="luxury-glass absolute bottom-6 left-1/2 z-30 flex min-w-[290px] -translate-x-1/2 items-center gap-4 px-6 py-3.5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F3EDE4] shadow-[inset_0_2px_4px_rgba(65,35,15,0.08)]">
                <TechIcon icon={activeSkill.icon} className="h-6 w-6" />
              </div>
              <div>
                <span className="font-tech-mono text-[10px] font-medium tracking-[0.2em] text-[#F58A1F] uppercase">
                  {activeSkill.category}
                </span>
                <h3 className="font-heading-sans text-base font-bold text-[#1C1009]">
                  {activeSkill.name}
                </h3>
              </div>
            </div>
          )}
        </div>

        {/* Lightweight Interactive Card Layout for Mobile / Compact Viewports */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:hidden">
          {filteredSkills.map((skill) => {
            const isSelected = activeSkill?.id === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setSelectedSkillId(skill.id)}
                className={`flex items-center gap-4 rounded-[22px] p-4 text-left transition-all duration-200 ${
                  isSelected
                    ? "bg-gradient-to-br from-[#41230F] to-[#1C1009] text-[#FFFCF8] shadow-[0_16px_32px_rgba(28,16,9,0.22)]"
                    : "soft-raised text-[#1C1009]"
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                    isSelected ? "bg-[#FFFCF8]" : "bg-[#F3EDE4]"
                  }`}
                >
                  <TechIcon icon={skill.icon} className="h-5 w-5" />
                </span>
                <div>
                  <span
                    className={`font-tech-mono text-[10px] tracking-[0.18em] uppercase ${
                      isSelected ? "text-[#FFD5A2]" : "text-[#67594D]"
                    }`}
                  >
                    {skill.category}
                  </span>
                  <p className="font-heading-sans text-base font-bold">
                    {skill.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
