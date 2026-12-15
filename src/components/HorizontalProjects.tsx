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
import { useSmoothScroll } from "./SmoothScrollProvider";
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
        t.includes("express") ||
        t.includes("node") ||
        t.includes("mysql") ||
        t.includes("mongo"),
    );
  }
  if (filter === "Full Stack") {
    return (
      techs.some((t) => t.includes("react") || t.includes("next")) &&
      techs.some(
        (t) =>
          t.includes("express") || t.includes("node") || t.includes("python"),
      )
    );
  }
  return false;
}

interface MeasuredTrack {
  startX: number;
  endX: number;
  travelX: number;
  stops: number[];
}

export function HorizontalProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileSlideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const wheelSnapTimerRef = useRef<number>(0);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollY: number;
  }>({ active: false, startX: 0, startScrollY: 0 });

  const { scrollTo, stopSmoothScroll } = useSmoothScroll();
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
  const activeIndex = useMemo(() => {
    if (total <= 1) return 0;
    const exact = progress * (total - 1);
    return Math.min(total - 1, Math.max(0, Math.round(exact)));
  }, [progress, total]);

  const measureDesktopTrack = useCallback((): MeasuredTrack => {
    const stage = stageRef.current;
    const slides = slideRefs.current.slice(0, total);
    const firstSlide = slides[0];
    const lastSlide = slides[total - 1];

    if (!stage || !firstSlide || !lastSlide || total <= 0) {
      return { startX: 0, endX: 0, travelX: 1, stops: [0] };
    }

    const stageWidth = stage.clientWidth;
    const centers = slides.map((el) =>
      el ? el.offsetLeft + el.offsetWidth / 2 : 0,
    );

    const firstCenter = centers[0];
    const lastCenter = centers[centers.length - 1];
    const startX = stageWidth / 2 - firstCenter;
    const endX = stageWidth / 2 - lastCenter;
    const span = lastCenter - firstCenter;
    const stops =
      span > 0
        ? centers.map((c) => Math.max(0, Math.min(1, (c - firstCenter) / span)))
        : [0];

    return {
      startX,
      endX,
      travelX: Math.max(1, Math.abs(startX - endX)),
      stops,
    };
  }, [total]);

  const navigateToIndex = useCallback(
    (index: number, immediate = false) => {
      if (total <= 1) return;
      const clamped = Math.max(0, Math.min(total - 1, index));
      const { stops } = measureDesktopTrack();
      const targetProgress =
        stops[clamped] ?? clamped / Math.max(1, total - 1);

      const st = scrollTriggerRef.current;
      if (isDesktopPinned && st) {
        const y = st.start + targetProgress * (st.end - st.start);
        scrollTo(y, 0, immediate);
        return;
      }

      const track = mobileTrackRef.current;
      const targetSlide = mobileSlideRefs.current[clamped];
      if (track && targetSlide) {
        const targetLeft =
          targetSlide.offsetLeft -
          (track.clientWidth - targetSlide.offsetWidth) / 2;
        track.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: immediate ? "auto" : "smooth",
        });
      }
    },
    [isDesktopPinned, measureDesktopTrack, scrollTo, total],
  );

  useEffect(() => {
    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMode = () => {
      setIsDesktopPinned(window.innerWidth >= 768 && !mediaReduced.matches);
    };
    updateMode();
    window.addEventListener("resize", updateMode);
    mediaReduced.addEventListener("change", updateMode);
    return () => {
      window.removeEventListener("resize", updateMode);
      mediaReduced.removeEventListener("change", updateMode);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;

    ScrollTrigger.getById("projects-horizontal")?.kill();
    scrollTriggerRef.current = null;

    if (!section || !isDesktopPinned || !stage || !track || total <= 1) {
      return;
    }

    let resizeTimer = 0;
    const cleanupImages: Array<() => void> = [];

    const ctx = gsap.context(() => {
      let metrics = measureDesktopTrack();
      const applyX = (prog: number) => {
        const x = metrics.startX + (metrics.endX - metrics.startX) * prog;
        gsap.set(track, { x, force3D: true });
      };

      applyX(0);

      const st = ScrollTrigger.create({
        id: "projects-horizontal",
        trigger: section,
        start: "top top",
        end: () => `+=${Math.max(840, metrics.travelX * 0.9)}`,
        pin: true,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefreshInit: () => {
          metrics = measureDesktopTrack();
        },
        snap: {
          snapTo: (rawProgress: number) => {
            const { stops } = metrics;
            if (stops.length <= 1) return 0;
            let closest = stops[0];
            let minDist = Math.abs(rawProgress - closest);
            for (let i = 1; i < stops.length; i += 1) {
              const d = Math.abs(rawProgress - stops[i]);
              if (d < minDist) {
                minDist = d;
                closest = stops[i];
              }
            }
            return closest;
          },
          directional: false,
          duration: { min: 0.2, max: 0.4 },
          delay: 0.06,
          ease: "power2.out",
          inertia: false,
        },
        onRefresh: (self) => {
          scrollTriggerRef.current = self;
          applyX(self.progress);
          setProgress(self.progress);
        },
        onUpdate: (self) => {
          applyX(self.progress);
          setProgress(self.progress);
        },
      });

      scrollTriggerRef.current = st;
      ScrollTrigger.refresh();
    }, section);

    const scheduleRefresh = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => scheduleRefresh())
        : null;
    if (resizeObserver) {
      resizeObserver.observe(stage);
      resizeObserver.observe(section);
    }

    window.addEventListener("resize", scheduleRefresh);
    window.addEventListener("load", scheduleRefresh);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    const imgs = section.querySelectorAll("img");
    imgs.forEach((img) => {
      if (!img.complete) {
        const onImgDone = () => ScrollTrigger.refresh();
        img.addEventListener("load", onImgDone, { once: true });
        img.addEventListener("error", onImgDone, { once: true });
        cleanupImages.push(() => {
          img.removeEventListener("load", onImgDone);
          img.removeEventListener("error", onImgDone);
        });
      }
    });

    return () => {
      window.clearTimeout(resizeTimer);
      window.clearTimeout(wheelSnapTimerRef.current);
      window.removeEventListener("resize", scheduleRefresh);
      window.removeEventListener("load", scheduleRefresh);
      resizeObserver?.disconnect();
      cleanupImages.forEach((fn) => fn());
      ctx.revert();
      ScrollTrigger.getById("projects-horizontal")?.kill();
      scrollTriggerRef.current = null;
    };
  }, [isDesktopPinned, measureDesktopTrack, total]);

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
        scrollTo(nextY, 0, true);

        window.clearTimeout(wheelSnapTimerRef.current);
        wheelSnapTimerRef.current = window.setTimeout(() => {
          const currentSt = scrollTriggerRef.current;
          if (!currentSt) return;
          const nearest = Math.round(currentSt.progress * Math.max(0, total - 1));
          navigateToIndex(nearest);
        }, 140);
      }
    },
    [isDesktopPinned, navigateToIndex, scrollTo, total],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktopPinned) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    stopSmoothScroll();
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
      Math.min(st.end, dragRef.current.startScrollY - dx * 1.2),
    );
    scrollTo(nextY, 0, true);
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    const st = scrollTriggerRef.current;
    if (st && total > 1) {
      const nearest = Math.round(st.progress * (total - 1));
      navigateToIndex(nearest);
    }
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track || isDesktopPinned || total <= 1) return;

    const centerX = track.scrollLeft + track.clientWidth / 2;
    const slides = mobileSlideRefs.current.slice(0, total);
    const firstSlide = slides[0];
    const lastSlide = slides[total - 1];
    if (!firstSlide || !lastSlide) return;

    const firstCenter = firstSlide.offsetLeft + firstSlide.offsetWidth / 2;
    const lastCenter = lastSlide.offsetLeft + lastSlide.offsetWidth / 2;
    const span = lastCenter - firstCenter;
    if (span <= 0) {
      setProgress(0);
      return;
    }

    const nextProgress = Math.max(
      0,
      Math.min(1, (centerX - firstCenter) / span),
    );
    setProgress(nextProgress);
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
  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0];

  return (
    <>
      <section
        id="projects"
        ref={sectionRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="Selected projects"
        className="relative flex flex-col justify-between overflow-x-clip pt-24 pb-10 focus:outline-none md:min-h-[100dvh] md:pt-[clamp(78px,10dvh,100px)] md:pb-[clamp(14px,2.2dvh,26px)]"
      >
        {/* Top Header + Filter Pills + Counter */}
        <div className="mx-auto w-full max-w-[1280px] shrink-0 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="font-tech-mono text-[11px] font-semibold tracking-[0.22em] text-[#67594D] uppercase sm:text-xs">
                {projects.label}
              </span>
              <h2 className="font-heading-sans mt-1.5 text-[clamp(1.75rem,min(3.3vw,4.3dvh),3.25rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#1C1009]">
                <span className="block">{projects.headingTop}</span>
                <span className="text-espresso-orange-gradient block pb-0.5">
                  {projects.headingBottom}
                </span>
              </h2>
              <p className="mt-1.5 max-w-xl text-[clamp(0.84rem,1.45dvh,0.98rem)] leading-[1.45] text-[#67594D]">
                {projects.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 md:flex-col md:items-end">
              {/* Premium Glass Pill Filters (shown when >1 filter applies) */}
              {availableFilters.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Filter projects"
                  className="soft-recessed inline-flex flex-wrap items-center gap-1 rounded-2xl p-1 sm:rounded-full"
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
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors duration-200 sm:px-3.5 sm:text-xs ${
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
                <div className="flex items-center gap-2.5">
                  {activeProject && (
                    <span className="hidden font-tech-mono text-[11px] font-medium tracking-[0.14em] text-[#67594D] uppercase xl:inline">
                      {activeProject.title}
                    </span>
                  )}
                  <span
                    aria-live="polite"
                    className="font-tech-mono mr-0.5 text-sm font-semibold tracking-[0.18em] text-[#1C1009]"
                  >
                    <span className="text-[#C85C0B]">{currentLabel}</span>
                    <span className="mx-1.5 text-[#67594D]">/</span>
                    <span className="text-[#67594D]">{totalLabel}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => navigateToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="btn-secondary-tactile flex h-9 w-9 items-center justify-center rounded-full disabled:opacity-40 sm:h-10 sm:w-10"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateToIndex(activeIndex + 1)}
                  disabled={activeIndex >= total - 1}
                  aria-label="Next project"
                  className="btn-secondary-tactile flex h-9 w-9 items-center justify-center rounded-full disabled:opacity-40 sm:h-10 sm:w-10"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Centered Horizontal Track vs Mobile Native Snap Track */}
        {isDesktopPinned ? (
          <div
            ref={stageRef}
            onWheel={handleDesktopWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative my-[clamp(8px,1.5dvh,20px)] flex w-full flex-1 items-center cursor-grab select-none active:cursor-grabbing"
            style={{ perspective: "1600px" }}
          >
            <div
              ref={trackRef}
              className="relative flex items-center gap-[clamp(64px,12vw,240px)] will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              {filteredProjects.map((project, idx) => {
                const targetFloat = progress * Math.max(0, total - 1);
                const offset = idx - targetFloat;
                const absOffset = Math.abs(offset);
                const scale = Math.max(0.9, 1 - absOffset * 0.09);
                const opacity = Math.max(0, 1 - absOffset * 1.05);
                const rotateY = Math.max(-8, Math.min(8, -offset * 7));

                return (
                  <div
                    key={project.id}
                    ref={(el) => {
                      slideRefs.current[idx] = el;
                    }}
                    data-project-slide={project.id}
                    className="w-[min(86vw,1060px)] shrink-0"
                  >
                    <div
                      style={{
                        transform: `perspective(1400px) rotateY(${rotateY.toFixed(
                          2,
                        )}deg) scale(${scale.toFixed(3)})`,
                        opacity,
                        pointerEvents: absOffset < 0.45 ? "auto" : "none",
                      }}
                    >
                      <ProjectCard
                        project={project}
                        isActive={idx === activeIndex}
                        parallaxOffset={offset * -18}
                        onOpenDetails={setSelectedProject}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mobile & Reduced-Motion Native Horizontal Scroll Snap Presentation */
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[5vw] py-3"
          >
            {filteredProjects.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => {
                  mobileSlideRefs.current[idx] = el;
                }}
                data-project-slide={project.id}
                className="w-[90vw] shrink-0 snap-center sm:w-[84vw]"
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
        <div className="mx-auto w-full max-w-[1280px] shrink-0 px-4 sm:px-6 lg:px-8">
          <div className="mt-2 flex items-center gap-4">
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
