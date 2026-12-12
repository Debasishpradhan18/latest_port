"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { ProjectItem } from "@/data/portfolio";
import { PremiumButton } from "./PremiumButton";
import { ProjectDeviceMockups } from "./ProjectDeviceMockups";

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const galleryImages = [
    ...(project.screenshotUrl ? [project.screenshotUrl] : []),
    ...(project.screenshots || []),
  ].filter((src, idx, arr) => Boolean(src?.trim()) && arr.indexOf(src) === idx);

  const hasTech = Boolean(project.technologies && project.technologies.length > 0);
  const hasFeatures = Boolean(project.features && project.features.length > 0);
  const hasProblem = Boolean(
    project.problemStatement && project.problemStatement.trim(),
  );
  const hasSolution = Boolean(project.solution && project.solution.trim());
  const hasArchitecture = Boolean(
    project.architectureDiagram && project.architectureDiagram.trim(),
  );
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-[#1C1009]/48 backdrop-blur-md"
      />

      <div className="luxury-glass relative z-10 flex h-full max-h-[92svh] w-full max-w-[1200px] flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#41230F]/10 px-6 py-5 sm:px-10 sm:py-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-tech-mono text-xs font-semibold tracking-[0.22em] text-[#C85C0B] uppercase">
              Project {project.number}
            </span>
            <span className="soft-raised rounded-full px-3 py-1 font-tech-mono text-[10px] font-semibold tracking-[0.16em] text-[#67594D] uppercase">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="soft-raised flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#1C1009] transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Full-Screen Presentation Body */}
        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-10 sm:py-9">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info Column */}
            <div className="space-y-7 lg:col-span-6">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-heading-sans text-3xl font-extrabold tracking-tight text-[#1C1009] sm:text-5xl"
                >
                  {project.title}
                </h3>
              </div>

              {/* Project Overview */}
              <div>
                <h4 className="font-tech-mono text-[11px] font-semibold tracking-[0.2em] text-[#67594D] uppercase">
                  Project Overview
                </h4>
                <p className="mt-2.5 text-base leading-[1.68] text-[#1C1009]">
                  {project.description}
                </p>
                {project.extendedOverview && project.extendedOverview.trim() && (
                  <p className="mt-3 text-sm leading-[1.68] text-[#67594D] sm:text-base">
                    {project.extendedOverview}
                  </p>
                )}
              </div>

              {/* Problem Statement */}
              {hasProblem && (
                <div className="rounded-2xl border border-[#41230F]/10 bg-[#FAF6EF]/80 p-5">
                  <h4 className="font-tech-mono text-[11px] font-semibold tracking-[0.2em] text-[#C85C0B] uppercase">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-[1.68] text-[#1C1009] sm:text-base">
                    {project.problemStatement}
                  </p>
                </div>
              )}

              {/* Solution */}
              {hasSolution && (
                <div className="rounded-2xl border border-[#41230F]/10 bg-[#FFFCF8]/80 p-5">
                  <h4 className="font-tech-mono text-[11px] font-semibold tracking-[0.2em] text-[#41230F] uppercase">
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-[1.68] text-[#1C1009] sm:text-base">
                    {project.solution}
                  </p>
                </div>
              )}

              {/* Confirmed Key Features */}
              {hasFeatures && project.features && (
                <div>
                  <h4 className="font-tech-mono text-[11px] font-semibold tracking-[0.2em] text-[#67594D] uppercase">
                    Key Features
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#1C1009] sm:text-base">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58A1F]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Confirmed Technology Stack */}
              {hasTech && project.technologies && (
                <div>
                  <h4 className="font-tech-mono text-[11px] font-semibold tracking-[0.2em] text-[#67594D] uppercase">
                    Technology Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="soft-raised rounded-full px-3.5 py-1.5 font-tech-mono text-xs font-medium text-[#41230F]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* External Links */}
              {(hasGithub || hasLive) && (
                <div className="flex flex-wrap gap-3 border-t border-[#41230F]/10 pt-5">
                  {hasGithub && (
                    <PremiumButton
                      variant="secondary"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <SiGithub className="h-4 w-4" />
                        <span>GitHub Repository</span>
                      </span>
                    </PremiumButton>
                  )}
                  {hasLive && (
                    <PremiumButton
                      variant="primary"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span>Live Demonstration</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </PremiumButton>
                  )}
                </div>
              )}
            </div>

            {/* Right Visual Presentation Column */}
            <div className="space-y-6 lg:col-span-6">
              {galleryImages.length > 0 ? (
                <div className="space-y-4">
                  <h4 className="font-tech-mono text-[11px] font-semibold tracking-[0.2em] text-[#67594D] uppercase">
                    Screenshot Gallery
                  </h4>
                  {galleryImages.map((src, idx) => (
                    <div
                      key={`${src}-${idx}`}
                      className="overflow-hidden rounded-[24px] border border-white/85 shadow-[0_20px_48px_rgba(65,35,15,0.12)]"
                    >
                      <Image
                        src={src}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        width={800}
                        height={500}
                        unoptimized
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-[28px] border border-[#41230F]/8 bg-[#FAF6EF]/80 p-4 sm:p-6">
                  <ProjectDeviceMockups project={project} isActive />
                </div>
              )}

              {hasArchitecture && project.architectureDiagram && (
                <div className="space-y-3">
                  <h4 className="font-tech-mono text-[11px] font-semibold tracking-[0.2em] text-[#67594D] uppercase">
                    Architecture Diagram
                  </h4>
                  <div className="overflow-hidden rounded-[24px] border border-white/85 bg-[#FFFCF8] p-3 shadow-[0_18px_40px_rgba(65,35,15,0.1)]">
                    <Image
                      src={project.architectureDiagram}
                      alt={`${project.title} architecture diagram`}
                      width={800}
                      height={500}
                      unoptimized
                      className="h-auto w-full rounded-xl object-contain"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
