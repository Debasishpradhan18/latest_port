"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./SkillIcons";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { GlassCard } from "./GlassCard";
import { MagneticButton } from "./MagneticButton";

interface HorizontalProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function HorizontalProjects({ onSelectProject }: HorizontalProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollY: number;
    moved: boolean;
  }>({ active: false, startX: 0, startScrollY: 0, moved: false });

  const { projects } = portfolioData;
  const totalProjects = projects.items.length;

  const [progress, setProgress] = useState(0);
  const [isDesktopPinned, setIsDesktopPinned] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const activeIndex = Math.min(
    totalProjects - 1,
    Math.max(0, Math.round(progress * (totalProjects - 1))),
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setup = () => {
      const desktop = window.innerWidth >= 768 && !reducedMotion;
      setIsDesktopPinned(desktop);

      scrollTriggerRef.current?.kill();
      scrollTriggerRef.current = null;

      if (!desktop || totalProjects <= 1) return;

      const distance = Math.max(720, (totalProjects - 1) * 860);
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${distance}`,
        pin: true,
        pinSpacing: true,
        scrub: 0.7,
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
  }, [totalProjects]);

  const navigateToProject = useCallback(
    (targetIndex: number) => {
      if (totalProjects <= 1) return;
      const clampedIndex = Math.max(0, Math.min(totalProjects - 1, targetIndex));
      const targetProgress = clampedIndex / (totalProjects - 1);

      const st = scrollTriggerRef.current;
      if (isDesktopPinned && st) {
        const targetY = st.start + targetProgress * (st.end - st.start);
        window.scrollTo({ top: targetY, behavior: "smooth" });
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
    [isDesktopPinned, totalProjects],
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
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !scrollTriggerRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragRef.current.moved = true;
    }
    const st = scrollTriggerRef.current;
    const targetY = Math.max(
      st.start,
      Math.min(st.end, dragRef.current.startScrollY - dx * 1.3),
    );
    window.scrollTo({ top: targetY, behavior: "auto" });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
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
      navigateToProject(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      navigateToProject(activeIndex - 1);
    }
  };

  const currentLabel = String(activeIndex + 1).padStart(2, "0");
  const totalLabel = String(totalProjects).padStart(2, "0");

  return (
    <section
      id="projects"
      ref={sectionRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Selected Projects"
      className="pointer-events-none perspective-stage relative z-10 flex min-h-[100svh] w-full flex-col justify-center overflow-hidden px-5 py-24 focus:outline-none sm:px-8 lg:px-16"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-6xl">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-tech-mono text-[11px] tracking-[0.26em] text-[#F5B76B]">
                04
              </span>
              <span className="h-[1px] w-4 bg-[#F5B76B]/50" />
              <span className="text-xs tracking-widest text-[#94A8BF]">
                {projects.japaneseLabel}
              </span>
            </div>
            <h2 className="font-display-serif mt-2 text-4xl font-medium tracking-tight text-[#F2F0EA] sm:text-5xl">
              {projects.heading}
            </h2>
            <p className="mt-2 max-w-lg text-sm text-[#94A8BF]">
              {projects.subtitle}
            </p>
          </div>

          {/* Project Counter + Arrow Controls */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="font-tech-mono mr-2 text-xs tracking-[0.22em] text-[#F2F0EA]">
              <span className="text-[#F5B76B]">{currentLabel}</span>
              <span className="mx-2 text-[#94A8BF]/50">—</span>
              <span className="text-[#94A8BF]">{totalLabel}</span>
            </span>

            <MagneticButton
              onClick={() => navigateToProject(activeIndex - 1)}
              disabled={activeIndex === 0}
              ariaLabel="Previous project"
              className="h-10 w-10 rounded-full border border-white/15 bg-[#101827]/60 text-[#F2F0EA] backdrop-blur-md transition-colors hover:border-[#F5B76B]/50 hover:text-[#F5B76B] disabled:opacity-35"
            >
              <ArrowLeft className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => navigateToProject(activeIndex + 1)}
              disabled={activeIndex === totalProjects - 1}
              ariaLabel="Next project"
              className="h-10 w-10 rounded-full border border-white/15 bg-[#101827]/60 text-[#F2F0EA] backdrop-blur-md transition-colors hover:border-[#F5B76B]/50 hover:text-[#F5B76B] disabled:opacity-35"
            >
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Desktop Synchronized 3D Horizontal Gallery */}
        {isDesktopPinned ? (
          <div
            onWheel={handleDesktopWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative mt-10 h-[430px] w-full cursor-grab select-none active:cursor-grabbing lg:h-[460px]"
            style={{ perspective: "1500px" }}
          >
            <div
              className="relative flex h-full w-full items-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              {projects.items.map((project, idx) => {
                const offset = idx - progress * (totalProjects - 1);
                const absOffset = Math.abs(offset);
                const translateX = offset * 620;
                const translateZ = -absOffset * 130;
                const rotateY = Math.max(-18, Math.min(18, -offset * 11));
                const scale = Math.max(0.88, 1 - absOffset * 0.08);
                const opacity = Math.max(0.45, 1 - absOffset * 0.36);
                const isActive = absOffset < 0.45;

                return (
                  <div
                    key={project.id}
                    style={{
                      position: "absolute",
                      left: 0,
                      width: "min(620px, 78vw)",
                      transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex: 10 - Math.round(absOffset),
                      transition: isDragging
                        ? "none"
                        : "opacity 200ms ease",
                    }}
                  >
                    <ProjectCardBody
                      project={project}
                      isActive={isActive}
                      onOpenDetails={() => {
                        if (!dragRef.current.moved) {
                          onSelectProject(project);
                        }
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mobile / Reduced Motion Native Horizontal Snap Gallery */
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
          >
            {projects.items.map((project, idx) => (
              <div
                key={project.id}
                className="w-[88vw] shrink-0 snap-center sm:w-[72vw]"
              >
                <ProjectCardBody
                  project={project}
                  isActive={idx === activeIndex}
                  onOpenDetails={() => onSelectProject(project)}
                />
              </div>
            ))}
          </div>
        )}

        {/* Horizontal Progress Line */}
        <div className="mt-8 flex items-center gap-4">
          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#C94B3C] via-[#F5B76B] to-[#F2F0EA]"
              style={{
                width: `${Math.max(12, (1 / Math.max(1, totalProjects)) * 100 + progress * (100 - 100 / Math.max(1, totalProjects)))}%`,
                transition: isDesktopPinned ? "none" : "width 240ms ease",
              }}
            />
          </div>
          <div className="flex items-center gap-2">
            {projects.items.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => navigateToProject(idx)}
                aria-label={`View project ${project.number}: ${project.title}`}
                className={`font-tech-mono rounded-full px-2.5 py-0.5 text-[10px] tracking-widest transition-colors ${
                  idx === activeIndex
                    ? "bg-[#F5B76B]/20 text-[#F5B76B] ring-1 ring-[#F5B76B]/40"
                    : "text-[#94A8BF]/70 hover:text-[#F2F0EA]"
                }`}
              >
                {project.number}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProjectCardBodyProps {
  project: ProjectItem;
  isActive: boolean;
  onOpenDetails: () => void;
}

function ProjectCardBody({
  project,
  isActive,
  onOpenDetails,
}: ProjectCardBodyProps) {
  const hasScreenshot = Boolean(project.screenshotUrl && project.screenshotUrl.trim());
  const hasTech = Boolean(project.technologies && project.technologies.length > 0);
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());

  return (
    <GlassCard
      tiltIntensity={isActive ? 5 : 2}
      accent={project.accentHue}
      className={`p-6 sm:p-8 ${
        isActive
          ? "border-[#F5B76B]/30 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"
          : ""
      }`}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
        {/* Visual / Abstract Typographic Cover */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#05070D]/65 md:col-span-5">
          {hasScreenshot && project.screenshotUrl ? (
            <Image
              src={project.screenshotUrl}
              alt={`${project.title} screenshot`}
              width={480}
              height={320}
              unoptimized
              className="h-44 w-full object-cover md:h-full"
            />
          ) : (
            <div className="relative flex h-44 flex-col justify-between p-5 md:h-full md:min-h-[260px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  background:
                    project.accentHue === "vermilion"
                      ? "radial-gradient(circle at 75% 25%, rgba(201,75,60,0.22), transparent 68%)"
                      : "radial-gradient(circle at 75% 25%, rgba(245,183,107,0.22), transparent 68%)",
                }}
              />
              {/* Subtle Shoji architectural lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-white/[0.06]"
              />
              <div className="relative flex items-center justify-between">
                <span className="font-tech-mono text-[10px] tracking-[0.26em] text-[#94A8BF]">
                  {project.japaneseLabel}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    project.accentHue === "vermilion"
                      ? "bg-[#C94B3C]"
                      : "bg-[#F5B76B]"
                  }`}
                />
              </div>
              <div className="relative my-auto py-3">
                <span className="font-display-serif block text-6xl font-normal leading-none text-[#F2F0EA]/16 select-none">
                  {project.number}
                </span>
                <span className="font-display-serif -mt-3 block text-2xl tracking-wide text-[#F2F0EA]/92">
                  {project.title}
                </span>
              </div>
              <div className="relative flex items-center justify-between border-t border-white/10 pt-3 font-tech-mono text-[10px] tracking-widest text-[#94A8BF]/70">
                <span>ARCHIVE</span>
                <span>{project.number}</span>
              </div>
            </div>
          )}
        </div>

        {/* Info & Actions */}
        <div className="flex flex-col justify-between md:col-span-7">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display-serif text-4xl font-light text-[#F5B76B]/90 sm:text-5xl">
                {project.number}
              </span>
              <span className="font-tech-mono text-[10px] tracking-[0.24em] text-[#94A8BF]/80 uppercase">
                Selected Work
              </span>
            </div>

            <h3 className="font-display-serif mt-3 text-3xl font-medium text-[#F2F0EA]">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#94A8BF]">
              {project.description}
            </p>

            {hasTech && project.technologies && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-tech-mono text-[10px] text-[#F2F0EA]/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
            <MagneticButton
              onClick={onOpenDetails}
              className="gap-2 rounded-full border border-[#F5B76B]/45 bg-[#F5B76B]/14 px-4 py-2 text-xs font-medium text-[#F2F0EA] transition-colors hover:border-[#F5B76B] hover:bg-[#F5B76B]/24"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#F5B76B]" />
            </MagneticButton>

            {hasGithub && (
              <MagneticButton
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F2F0EA]/85 transition-colors hover:border-[#F5B76B]/40 hover:text-[#F5B76B]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </MagneticButton>
            )}

            {hasLive && (
              <MagneticButton
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F2F0EA]/85 transition-colors hover:border-[#F5B76B]/40 hover:text-[#F5B76B]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            )}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
