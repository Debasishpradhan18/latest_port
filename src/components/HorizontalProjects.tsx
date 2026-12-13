"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  portfolioData,
  type ProjectFilterCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetails } from "./ProjectDetails";

const CANDIDATE_FILTERS: Exclude<ProjectFilterCategory, "All Projects">[] = [
  "Full Stack",
  "Frontend",
  "Backend",
  "Python",
];

function projectMatchesFilter(
  project: ProjectItem,
  filter: ProjectFilterCategory,
): boolean {
  if (filter === "All Projects") return true;
  if (project.filterCategories?.includes(filter)) return true;
  const techs = (project.technologies || []).map((t) => t.toLowerCase());
  if (filter === "Python") return techs.some((t) => t.includes("python"));
  if (filter === "Frontend") {
    return techs.some((t) => t.includes("react") || t.includes("next"));
  }
  if (filter === "Backend") {
    return techs.some(
      (t) =>
        t.includes("express") || t.includes("node") || t.includes("mysql") || t.includes("mongo"),
    );
  }
  if (filter === "Full Stack") {
    return (
      techs.some((t) => t.includes("react") || t.includes("next")) &&
      techs.some((t) => t.includes("express") || t.includes("node") || t.includes("python"))
    );
  }
  return false;
}

export function HorizontalProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollY: number;
  }>({ active: false, startX: 0, startScrollY: 0 });

  const { projects } = portfolioData;

  const [selectedFilter, setSelectedFilter] =
    useState<ProjectFilterCategory>("All Projects");
  const [progress, setProgress] = useState(0);
  const [isDesktopPinned, setIsDesktopPinned] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  // Only display relevant filters based on confirmed project technologies
  const availableFilters = useMemo<ProjectFilterCategory[]>(() => {
    const active: ProjectFilterCategory[] = ["All Projects"];
    for (const candidate of CANDIDATE_FILTERS) {
      if (projects.items.some((p) => projectMatchesFilter(p, candidate))) {
        active.push(candidate);
      }
    }
    return active;
  }, [projects.items]);

  const filteredProjects = useMemo(
    () => projects.items.filter((p) => projectMatchesFilter(p, selectedFilter)),
    [projects.items, selectedFilter],
  );

  const total = filteredProjects.length;
  const activeIndex = Math.min(
    Math.max(0, total - 1),
    Math.max(0, Math.round(progress * Math.max(0, total - 1))),
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const setup = () => {
      const desktop = window.innerWidth >= 768 && !reducedMotion;
      setIsDesktopPinned(desktop);

      scrollTriggerRef.current?.kill();
      scrollTriggerRef.current = null;

      if (!desktop || total <= 1) return;

      const distance = Math.max(900, (total - 1) * 980);
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${distance}`,
        pin: true,
        pinSpacing: true,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    };

    setup();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setup();
        ScrollTrigger.refresh();
      }, 180);
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      scrollTriggerRef.current?.kill();
      scrollTriggerRef.current = null;
    };
  }, [total]);

  const navigateToIndex = useCallback(
    (index: number) => {
      if (total <= 1) return;
      const clamped = Math.max(0, Math.min(total - 1, index));
      const targetProgress = clamped / (total - 1);

      const st = scrollTriggerRef.current;
      if (isDesktopPinned && st) {
        const y = st.start + targetProgress * (st.end - st.start);
        window.scrollTo({ top: y, behavior: "smooth" });
        return;
      }

      const track = mobileTrackRef.current;
      if (track) {
        const maxLeft = track.scrollWidth - track.clientWidth;
        track.scrollTo({
          left: targetProgress * maxLeft,
          behavior: "smooth",
        });
      }
    },
    [isDesktopPinned, total],
  );

  const handleDesktopWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      const st = scrollTriggerRef.current;
      if (!isDesktopPinned || !st || !st.isActive) return;

      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault();
        const nextY = Math.max(
          st.start,
          Math.min(st.end, window.scrollY + e.deltaX * 1.15),
        );
        window.scrollTo({ top: nextY, behavior: "auto" });
      }
    },
    [isDesktopPinned],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktopPinned) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollY: window.scrollY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !scrollTriggerRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const st = scrollTriggerRef.current;
    const nextY = Math.max(
      st.start,
      Math.min(st.end, dragRef.current.startScrollY - dx * 1.25),
    );
    window.scrollTo({ top: nextY, behavior: "auto" });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track || isDesktopPinned) return;
    const maxLeft = track.scrollWidth - track.clientWidth;
    if (maxLeft <= 0) {
      setProgress(0);
      return;
    }
    setProgress(Math.max(0, Math.min(1, track.scrollLeft / maxLeft)));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      navigateToIndex(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      navigateToIndex(activeIndex - 1);
    }
  };

  const currentLabel = String(activeIndex + 1).padStart(2, "0");
  const totalLabel = String(total).padStart(2, "0");

  return (
    <>
      <section
        id="projects"
        ref={sectionRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="Selected projects"
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pt-20 pb-8 focus:outline-none sm:px-6 sm:pt-24 sm:pb-10 lg:px-8"
      >
        <div className="mx-auto w-full max-w-[1280px]">
          {/* Header + Filter Pills + Counter */}
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <span className="font-tech-mono text-xs font-semibold tracking-[0.22em] text-[#67594D] uppercase">
                {projects.label}
              </span>
              <h2 className="font-heading-sans mt-2.5 text-[clamp(2.5rem,4.5vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#1C1009]">
                <span className="block">{projects.headingTop}</span>
                <span className="text-espresso-orange-gradient block pb-1">
                  {projects.headingBottom}
                </span>
              </h2>
              <p className="mt-2.5 max-w-lg text-sm leading-[1.65] text-[#67594D] sm:text-base">
                {projects.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 lg:flex-col lg:items-end">
              {/* Premium Glass Pill Filters (shown when confirmed technologies exist) */}
              {availableFilters.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Filter projects"
                  className="soft-recessed inline-flex flex-wrap items-center gap-1 rounded-full p-1"
                >
                  {availableFilters.map((filter) => {
                    const active = selectedFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setSelectedFilter(filter);
                          setProgress(0);
                        }}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                          active
                            ? "bg-gradient-to-b from-[#41230F] to-[#1C1009] text-[#FFFCF8] shadow-[0_8px_18px_rgba(28,16,9,0.22)]"
                            : "text-[#67594D] hover:text-[#1C1009]"
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex items-center gap-3">
                <span className="font-tech-mono mr-1 text-sm font-semibold tracking-[0.18em] text-[#1C1009]">
                  <span className="text-[#C85C0B]">{currentLabel}</span>
                  <span className="mx-1.5 text-[#67594D]">/</span>
                  <span className="text-[#67594D]">{totalLabel}</span>
                </span>

                <button
                  type="button"
                  onClick={() => navigateToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="btn-secondary-tactile flex h-10 w-10 items-center justify-center rounded-full disabled:opacity-40 sm:h-11 sm:w-11"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateToIndex(activeIndex + 1)}
                  disabled={activeIndex >= total - 1}
                  aria-label="Next project"
                  className="btn-secondary-tactile flex h-10 w-10 items-center justify-center rounded-full disabled:opacity-40 sm:h-11 sm:w-11"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Cinematic 85% Viewport Horizontal Presentation */}
          {isDesktopPinned ? (
            <div
              onWheel={handleDesktopWheel}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="relative mt-6 h-[490px] w-full cursor-grab select-none active:cursor-grabbing lg:h-[510px]"
              style={{ perspective: "1600px" }}
            >
              <div
                className="relative flex h-full w-full items-start pt-1"
                style={{ transformStyle: "preserve-3d" }}
              >
                {filteredProjects.map((project, idx) => {
                  const offset = idx - progress * Math.max(0, total - 1);
                  const absOffset = Math.abs(offset);
                  const translateX = offset * 1120;
                  const translateZ = -absOffset * 180;
                  const rotateY = Math.max(-18, Math.min(18, -offset * 10));
                  const scale = Math.max(0.86, 1 - absOffset * 0.09);
                  const opacity = Math.max(0.42, 1 - absOffset * 0.36);

                  return (
                    <div
                      key={project.id}
                      style={{
                        position: "absolute",
                        left: 0,
                        width: "min(85vw, 1140px)",
                        transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                        opacity,
                        zIndex: 10 - Math.round(absOffset),
                      }}
                    >
                      <ProjectCard
                        project={project}
                        isActive={absOffset < 0.52}
                        parallaxOffset={offset * -22}
                        onOpenDetails={setSelectedProject}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Mobile Native Horizontal Scroll Snap Presentation */
            <div
              ref={mobileTrackRef}
              onScroll={handleMobileScroll}
              className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
            >
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className="w-[88vw] shrink-0 snap-center sm:w-[82vw]"
                >
                  <ProjectCard
                    project={project}
                    isActive={idx === activeIndex}
                    onOpenDetails={setSelectedProject}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Horizontal Progress Indicator */}
          <div className="mt-6 flex items-center gap-4">
            <div className="soft-recessed relative h-2.5 flex-1 overflow-hidden rounded-full p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#41230F] via-[#F58A1F] to-[#FFA743]"
                style={{
                  width: `${
                    (1 / Math.max(1, total)) * 100 +
                    progress * (100 - 100 / Math.max(1, total))
                  }%`,
                  transition: isDesktopPinned ? "none" : "width 240ms ease",
                }}
              />
            </div>

            <div className="flex items-center gap-1.5">
              {filteredProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => navigateToIndex(idx)}
                  aria-label={`Jump to project ${project.number}: ${project.title}`}
                  className={`font-tech-mono rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    idx === activeIndex
                      ? "bg-[#1C1009] text-[#FFFCF8]"
                      : "text-[#67594D] hover:text-[#1C1009]"
                  }`}
                >
                  {project.number}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
