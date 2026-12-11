"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { GitHubIcon } from "./SkillIcons";
import type { ProjectItem } from "@/data/portfolio";
import { GlassCard } from "./GlassCard";
import { MagneticButton } from "./MagneticButton";

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasScreenshot = Boolean(project.screenshotUrl && project.screenshotUrl.trim());
  const hasTech = Boolean(project.technologies && project.technologies.length > 0);
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());
  const hasExtended = Boolean(
    project.extendedOverview && project.extendedOverview.trim(),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-details-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-[#05070D]/75 backdrop-blur-md animate-[fadeIn_240ms_ease-out]"
      />

      {/* Modal Panel */}
      <div className="relative z-10 w-full max-w-2xl animate-[fadeSlideUp_300ms_ease-out]">
        <GlassCard
          enableTilt={false}
          accent={project.accentHue}
          className="max-h-[88svh] overflow-y-auto p-6 sm:p-9"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-tech-mono text-xs tracking-[0.26em] text-[#F5B76B]">
                  PROJECT {project.number}
                </span>
                <span className="h-[1px] w-4 bg-[#F5B76B]/45" />
                <span className="text-xs tracking-widest text-[#94A8BF]">
                  {project.japaneseLabel}
                </span>
              </div>
              <h3
                id="project-details-title"
                className="font-display-serif mt-2 text-3xl font-medium text-[#F2F0EA] sm:text-4xl"
              >
                {project.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F2F0EA]/80 transition-colors hover:border-[#F5B76B]/50 hover:text-[#F5B76B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Visual Cover / Screenshot */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#05070D]/70">
            {hasScreenshot && project.screenshotUrl ? (
              <Image
                src={project.screenshotUrl}
                alt={`${project.title} preview`}
                width={640}
                height={256}
                unoptimized
                className="h-56 w-full object-cover sm:h-64"
              />
            ) : (
              <div className="relative flex h-44 w-full items-center justify-center overflow-hidden sm:h-52">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-50"
                  style={{
                    background:
                      project.accentHue === "vermilion"
                        ? "radial-gradient(circle at 50% 45%, rgba(201,75,60,0.22), transparent 65%)"
                        : "radial-gradient(circle at 50% 45%, rgba(245,183,107,0.2), transparent 65%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-xl border border-white/[0.06]"
                />
                <div className="relative flex flex-col items-center text-center">
                  <span className="font-display-serif text-6xl font-normal tracking-tight text-[#F2F0EA]/14 select-none sm:text-7xl">
                    {project.number}
                  </span>
                  <span className="font-display-serif -mt-4 text-2xl tracking-wide text-[#F2F0EA]/90">
                    {project.title}
                  </span>
                  <span className="font-tech-mono mt-2 text-[10px] tracking-[0.26em] text-[#94A8BF]/75 uppercase">
                    {project.japaneseLabel}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="mt-6 space-y-4">
            <p className="text-sm leading-7 text-[#F2F0EA]/88 sm:text-base">
              {project.description}
            </p>
            {hasExtended && (
              <p className="text-sm leading-7 text-[#94A8BF]">
                {project.extendedOverview}
              </p>
            )}
          </div>

          {/* Optional Technology Tags */}
          {hasTech && project.technologies && (
            <div className="mt-6">
              <h4 className="font-tech-mono text-[11px] tracking-[0.22em] text-[#94A8BF] uppercase">
                Technologies
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-tech-mono text-xs text-[#F2F0EA]/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {hasGithub && (
                <MagneticButton
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#F2F0EA] transition-colors hover:border-[#F5B76B]/50 hover:text-[#F5B76B]"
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
                  className="gap-2 rounded-full border border-[#F5B76B]/45 bg-[#F5B76B]/14 px-4 py-2 text-xs font-medium text-[#F5B76B] transition-colors hover:bg-[#F5B76B]/24 hover:text-[#F2F0EA]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="font-tech-mono rounded-full border border-white/12 px-4 py-2 text-xs tracking-wider text-[#94A8BF] transition-colors hover:border-white/30 hover:text-[#F2F0EA]"
            >
              CLOSE · ESC
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
