"use client";

import React, { useCallback, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { ProjectItem } from "@/data/portfolio";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";
import { PremiumButton } from "./PremiumButton";

interface ProjectCardProps {
  project: ProjectItem;
  isActive: boolean;
  parallaxOffset?: number;
  onOpenDetails: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  isActive,
  parallaxOffset = 0,
  onOpenDetails,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const canTilt = useInteractiveMotion();

  const hasScreenshot = Boolean(project.screenshotUrl && project.screenshotUrl.trim());
  const hasTech = Boolean(project.technologies && project.technologies.length > 0);
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());
  const hasDetails = Boolean(
    (project.extendedOverview && project.extendedOverview.trim()) ||
      hasScreenshot ||
      hasTech,
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!canTilt || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / Math.max(1, rect.width);
      const py = (e.clientY - rect.top) / Math.max(1, rect.height);
      const ry = (px - 0.5) * 7;
      const rx = (0.5 - py) * 6;
      cardRef.current.style.transform = `perspective(1200px) rotateX(${rx.toFixed(
        2,
      )}deg) rotateY(${ry.toFixed(2)}deg)`;
    },
    [canTilt],
  );

  const handlePointerLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`luxury-glass overflow-hidden p-6 transition-all duration-300 sm:p-8 lg:p-10 ${
        isActive
          ? "shadow-[0_28px_65px_rgba(65,35,15,0.14),0_8px_18px_rgba(65,35,15,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)]"
          : ""
      }`}
    >
      <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:items-center">
        {/* Decorative Visual Cover / Optional Screenshot with Subtle Parallax */}
        <div className="relative h-[230px] overflow-hidden rounded-[24px] md:col-span-6 md:h-[310px]">
          {hasScreenshot && project.screenshotUrl ? (
            <div
              className="h-full w-full will-change-transform"
              style={{
                transform: `translate3d(${parallaxOffset.toFixed(1)}px, 0, 0) scale(1.06)`,
              }}
            >
              <Image
                src={project.screenshotUrl}
                alt={`${project.title} preview`}
                width={640}
                height={420}
                unoptimized
                className="h-full w-full object-cover"
              />
            </div>
          ) : project.artworkStyle === "amber" ? (
            /* ERP System: Warm Amber Translucent Geometric Composition */
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFE3C2] via-[#F7BC7D] to-[#F3EDE4] p-6">
              <div
                aria-hidden="true"
                className="relative h-full w-full will-change-transform"
                style={{
                  transform: `translate3d(${parallaxOffset.toFixed(1)}px, 0, 0)`,
                }}
              >
                <div className="absolute top-3 left-4 h-36 w-36 rounded-full bg-gradient-to-br from-[#F58A1F]/70 to-[#FFD5A2]/50 blur-[1px]" />
                <div className="absolute right-4 bottom-4 h-40 w-40 rounded-[28px] border border-white/80 bg-white/45 backdrop-blur-xl shadow-[0_20px_40px_rgba(190,90,15,0.16)] rotate-6" />
                <div className="absolute top-1/2 left-1/2 h-28 w-44 -translate-x-1/2 -translate-y-1/2 rounded-[22px] border border-white/85 bg-[#FFFCF8]/65 backdrop-blur-md shadow-[0_14px_30px_rgba(65,35,15,0.10)] -rotate-3 flex items-center justify-center">
                  <span className="font-heading-sans text-4xl font-extrabold tracking-tighter text-[#41230F]/80">
                    {project.number}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Aurix: Smoky Glass and Deep Chocolate Abstract Composition */
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1C1009] via-[#341B0D] to-[#41230F] p-6">
              <div
                aria-hidden="true"
                className="relative h-full w-full will-change-transform"
                style={{
                  transform: `translate3d(${parallaxOffset.toFixed(1)}px, 0, 0)`,
                }}
              >
                <div
                  className="absolute -top-6 right-2 h-40 w-40 rounded-full opacity-75 blur-xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(245, 138, 31, 0.72) 0%, transparent 70%)",
                  }}
                />
                <div className="absolute bottom-5 left-5 h-32 w-32 rounded-[26px] border border-white/15 bg-white/[0.08] backdrop-blur-xl -rotate-6" />
                <div className="absolute top-1/2 left-1/2 h-28 w-44 -translate-x-1/2 -translate-y-1/2 rounded-[22px] border border-[#FFD5A2]/30 bg-white/[0.11] backdrop-blur-md shadow-[0_20px_40px_rgba(0,0,0,0.35)] rotate-3 flex items-center justify-center">
                  <span className="font-heading-sans text-4xl font-extrabold tracking-tighter text-[#FFD5A2]">
                    {project.number}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Corner Badge */}
          <span className="font-tech-mono absolute top-4 left-4 rounded-full border border-white/70 bg-[#FFFCF8]/85 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-[#1C1009] backdrop-blur-md uppercase">
            Project {project.number}
          </span>
        </div>

        {/* Project Details Column */}
        <div className="flex flex-col justify-between md:col-span-6">
          <div>
            <span className="font-heading-sans text-5xl font-extrabold leading-none tracking-tight text-[#41230F]/18 select-none sm:text-6xl">
              {project.number}
            </span>

            <h3 className="font-heading-sans mt-2 text-3xl font-extrabold tracking-tight text-[#1C1009] sm:text-4xl">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#847568] sm:text-base">
              {project.description}
            </p>

            {hasTech && project.technologies && (
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="soft-raised rounded-full px-3 py-1 font-tech-mono text-[11px] font-medium text-[#41230F]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          {(hasDetails || hasGithub || hasLive) && (
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#41230F]/10 pt-5">
              {hasDetails && (
                <PremiumButton
                  variant="primary"
                  showArrow
                  onClick={() => onOpenDetails(project)}
                  className="px-5 py-2.5 text-xs sm:text-sm"
                >
                  View Project
                </PremiumButton>
              )}

              {hasGithub && (
                <PremiumButton
                  variant="secondary"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-xs sm:text-sm"
                >
                  <span className="inline-flex items-center gap-2">
                    <SiGithub className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </span>
                </PremiumButton>
              )}

              {hasLive && (
                <PremiumButton
                  variant="secondary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-xs sm:text-sm"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </PremiumButton>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
