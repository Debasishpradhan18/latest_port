"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { ProjectItem } from "@/data/portfolio";
import { PremiumButton } from "./PremiumButton";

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

  const hasScreenshot = Boolean(project.screenshotUrl && project.screenshotUrl.trim());
  const hasTech = Boolean(project.technologies && project.technologies.length > 0);
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-[#1C1009]/40 backdrop-blur-md"
      />

      <div className="luxury-glass relative z-10 max-h-[88svh] w-full max-w-2xl overflow-y-auto p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4 border-b border-[#41230F]/10 pb-5">
          <div>
            <span className="font-tech-mono text-xs font-medium tracking-[0.22em] text-[#F58A1F] uppercase">
              Project {project.number}
            </span>
            <h3
              id="project-modal-title"
              className="font-heading-sans mt-2 text-3xl font-extrabold text-[#1C1009] sm:text-4xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="soft-raised flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#1C1009]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {hasScreenshot && project.screenshotUrl && (
          <div className="mt-6 overflow-hidden rounded-[22px]">
            <Image
              src={project.screenshotUrl}
              alt={`${project.title} screenshot`}
              width={640}
              height={360}
              unoptimized
              className="h-56 w-full object-cover sm:h-64"
            />
          </div>
        )}

        <p className="mt-6 text-base leading-relaxed text-[#1C1009]/85">
          {project.description}
        </p>

        {project.extendedOverview && project.extendedOverview.trim() && (
          <p className="mt-4 text-sm leading-relaxed text-[#847568] sm:text-base">
            {project.extendedOverview}
          </p>
        )}

        {hasTech && project.technologies && (
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="soft-raised rounded-full px-3.5 py-1.5 font-tech-mono text-xs font-medium text-[#41230F]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {(hasGithub || hasLive) && (
          <div className="mt-8 flex flex-wrap gap-3 border-t border-[#41230F]/10 pt-5">
            {hasGithub && (
              <PremiumButton
                variant="secondary"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="inline-flex items-center gap-2">
                  <SiGithub className="h-4 w-4" />
                  <span>GitHub</span>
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
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </PremiumButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
