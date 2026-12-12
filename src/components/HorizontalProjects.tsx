"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetails } from "./ProjectDetails";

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
  const total = projects.items.length;

  const [progress, setProgress] = useState(0);
  const [isDesktopPinned, setIsDesktopPinned] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const activeIndex = Math.min(
    total - 1,
    Math.max(0, Math.round(progress * (total - 1))),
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

      const distance = Math.max(780, (total - 1) * 900);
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
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 py-20 focus:outline-none sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto w-full max-w-[1280px]">
          {/* Header + Counter & Arrow Controls */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-tech-mono text-xs font-medium tracking-[0.22em] text-[#847568] uppercase">
                {projects.label}
              </span>
              <h2 className="font-heading-sans mt-4 text-[clamp(2.65rem,4.7vw,4.5rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#1C1009]">
                <span className="block">{projects.headingTop}</span>
                <span className="text-espresso-orange-gradient block pb-1">
                  {projects.headingBottom}
                </span>
              </h2>
              <p className="mt-3 max-w-lg text-base text-[#847568]">
                {projects.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <span className="font-tech-mono mr-2 text-sm font-semibold tracking-[0.18em] text-[#1C1009]">
                <span className="text-[#F58A1F]">{currentLabel}</span>
                <span className="mx-1.5 text-[#847568]">/</span>
                <span className="text-[#847568]">{totalLabel}</span>
              </span>

              <button
                type="button"
                onClick={() => navigateToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous project"
                className="btn-secondary-tactile flex h-11 w-11 items-center justify-center rounded-full disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => navigateToIndex(activeIndex + 1)}
                disabled={activeIndex === total - 1}
                aria-label="Next project"
                className="btn-secondary-tactile flex h-11 w-11 items-center justify-center rounded-full disabled:opacity-40"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Desktop Pinned Horizontal Perspective Gallery */}
          {isDesktopPinned ? (
            <div
              onWheel={handleDesktopWheel}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="relative mt-10 h-[430px] w-full cursor-grab select-none active:cursor-grabbing"
              style={{ perspective: "1500px" }}
            >
              <div
                className="relative flex h-full w-full items-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                {projects.items.map((project, idx) => {
                  const offset = idx - progress * (total - 1);
                  const absOffset = Math.abs(offset);
                  const translateX = offset * 790;
                  const translateZ = -absOffset * 130;
                  const rotateY = Math.max(-16, Math.min(16, -offset * 9));
                  const scale = Math.max(0.89, 1 - absOffset * 0.08);
                  const opacity = Math.max(0.5, 1 - absOffset * 0.32);

                  return (
                    <div
                      key={project.id}
                      style={{
                        position: "absolute",
                        left: 0,
                        width: "min(760px, 82vw)",
                        transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                        opacity,
                        zIndex: 10 - Math.round(absOffset),
                      }}
                    >
                      <ProjectCard
                        project={project}
                        isActive={absOffset < 0.45}
                        parallaxOffset={offset * -18}
                        onOpenDetails={setSelectedProject}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Mobile Native Horizontal Scroll Snap Gallery */
            <div
              ref={mobileTrackRef}
              onScroll={handleMobileScroll}
              className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
            >
              {projects.items.map((project, idx) => (
                <div
                  key={project.id}
                  className="w-[88vw] shrink-0 snap-center sm:w-[76vw]"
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
          <div className="mt-8 flex items-center gap-4">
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
              {projects.items.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => navigateToIndex(idx)}
                  aria-label={`Jump to project ${project.number}: ${project.title}`}
                  className={`font-tech-mono rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    idx === activeIndex
                      ? "bg-[#1C1009] text-[#FFFCF8]"
                      : "text-[#847568] hover:text-[#1C1009]"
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
