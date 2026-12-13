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
      className="h-44 w-44 rounded-full bg-gradient-to-br from-[#FFD5A2] via-[#F58A1F]/80 to-[#41230F]/55 shadow-[0_24px_50px_rgba(245,138,31,0.3)] animate-[softFloat_6s_ease-in-out_infinite]"
    />
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Technical skills"
      className="relative px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Interactive 3D Amber Sculpture + Selected Skill Readout */}
        <div
          onPointerMove={handleStagePointerMove}
          onPointerLeave={() => setPointer({ x: 0, y: 0 })}
          className="relative order-2 flex min-h-[340px] items-center justify-center sm:min-h-[400px] lg:order-1 lg:col-span-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full opacity-75 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 213, 162, 0.72) 0%, rgba(245, 138, 31, 0.16) 52%, transparent 76%)",
            }}
          />

          <div className="relative z-10 h-[300px] w-[300px] sm:h-[360px] sm:w-[360px]">
            <SculptureErrorBoundary fallback={cssSculptureFallback}>
              <SkillsSculptureCanvas
                active={inView && interactive}
                pointer={pointer}
              />
            </SculptureErrorBoundary>
          </div>

          {activeSkill && (
            <div
              aria-live="polite"
              className="luxury-glass absolute bottom-2 left-1/2 z-20 flex min-w-[240px] -translate-x-1/2 items-center gap-3.5 px-5 py-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EDE4]">
                <TechIcon icon={activeSkill.icon} className="h-5 w-5" />
              </span>
              <div>
                <span className="font-tech-mono block text-[10px] font-semibold tracking-[0.18em] text-[#C85C0B] uppercase">
                  {activeSkill.category}
                </span>
                <p className="font-heading-sans text-sm font-bold text-[#1C1009]">
                  {activeSkill.name}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right: Editorial Heading, Filter, and Clean Interactive Skill Index */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <span className="font-tech-mono text-xs font-semibold tracking-[0.22em] text-[#67594D] uppercase">
            {skills.label}
          </span>
          <h2 className="font-heading-sans mt-3 text-[clamp(2.5rem,4.5vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#1C1009]">
            <span className="block">{skills.headingTop}</span>
            <span className="text-espresso-orange-gradient block pb-1">
              {skills.headingBottom}
            </span>
          </h2>
          <p className="mt-3 max-w-xl text-base leading-[1.65] text-[#67594D]">
            {skills.subtitle}
          </p>

          <div className="mt-7">
            <SkillsFilter selected={filter} onSelect={handleFilterChange} />
          </div>

          {/* Clean Hairline Index (no heavy repetitive card boxes) */}
          <div className="mt-6 divide-y divide-[#41230F]/10 border-t border-b border-[#41230F]/10">
            {filteredSkills.map((skill) => {
              const isSelected = activeSkill?.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillId(skill.id)}
                  onMouseEnter={() => setSelectedSkillId(skill.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full items-center justify-between gap-4 px-3 py-3.5 text-left transition-colors duration-200 ${
                    isSelected ? "bg-[#F3EDE4]/75" : "hover:bg-[#F3EDE4]/40"
                  }`}
                >
                  <span className="flex items-center gap-3.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFCF8] shadow-[0_4px_10px_rgba(65,35,15,0.06)]">
                      <TechIcon icon={skill.icon} className="h-4 w-4" />
                    </span>
                    <span
                      className={`font-heading-sans text-base font-bold transition-colors sm:text-lg ${
                        isSelected ? "text-[#1C1009]" : "text-[#41230F]/80"
                      }`}
                    >
                      {skill.name}
                    </span>
                  </span>

                  <span
                    className={`font-tech-mono text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                      isSelected ? "text-[#C85C0B]" : "text-[#67594D]"
                    }`}
                  >
                    {skill.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
