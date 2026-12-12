"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { ProjectItem } from "@/data/portfolio";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";
import { PremiumButton } from "./PremiumButton";
import { ProjectDeviceMockups } from "./ProjectDeviceMockups";
import { TechIcon, type AnyTechIconKey } from "./TechIcon";

interface ProjectCardProps {
  project: ProjectItem;
  isActive: boolean;
  parallaxOffset?: number;
  onOpenDetails: (project: ProjectItem) => void;
}

const GRADIENT_THEMES: Record<ProjectItem["gradientTheme"], string> = {
  "amber-cream":
    "bg-gradient-to-br from-[#FFFCF8]/90 via-[#FFF4E5]/85 to-[#FFE4C4]/75",
  "smoky-espresso":
    "bg-gradient-to-br from-[#FAF6EF]/92 via-[#F3EDE4]/90 to-[#EBD8C3]/80",
  "peach-gold":
    "bg-gradient-to-br from-[#FFFCF8]/92 via-[#FFEBD2]/80 to-[#F9D9B0]/70",
};

function mapTechToIcon(name: string): AnyTechIconKey | null {
  const key = name.toLowerCase();
  if (key.includes("python")) return "python";
  if (key.includes("javascript") || key === "js") return "javascript";
  if (key.includes("react")) return "react";
  if (key.includes("express")) return "express";
  if (key.includes("mysql")) return "mysql";
  if (key.includes("mongo")) return "mongodb";
  if (key.includes("algorithm") || key.includes("data structure") || key === "dsa") {
    return "dsa";
  }
  return null;
}

export function ProjectCard({
  project,
  isActive,
  parallaxOffset = 0,
  onOpenDetails,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const titleWordsRef = useRef<HTMLHeadingElement>(null);
  const canTilt = useInteractiveMotion();

  const hasTech = Boolean(project.technologies && project.technologies.length > 0);
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());
  const hasProposed = Boolean(
    project.proposedFeatures && project.proposedFeatures.length > 0,
  );

  // Word-by-word reveal pulse when slide becomes active
  useEffect(() => {
    if (!isActive || !titleWordsRef.current || !canTilt) return;
    const words = titleWordsRef.current.querySelectorAll<HTMLElement>("[data-word]");
    words.forEach((word, idx) => {
      word.style.transition = `transform 520ms cubic-bezier(0.22,1,0.36,1) ${idx * 65}ms, opacity 420ms ease ${idx * 65}ms`;
      word.style.transform = "translate3d(0, 0, 0)";
      word.style.opacity = "1";
    });
  }, [canTilt, isActive]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!canTilt || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / Math.max(1, rect.width);
      const py = (e.clientY - rect.top) / Math.max(1, rect.height);
      const ry = (px - 0.5) * 4.5;
      const rx = (0.5 - py) * 3.8;
      cardRef.current.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      cardRef.current.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      cardRef.current.style.setProperty("--ref-opacity", "1");
      cardRef.current.style.transform = `perspective(1400px) rotateX(${rx.toFixed(
        2,
      )}deg) rotateY(${ry.toFixed(2)}deg)`;
    },
    [canTilt],
  );

  const handlePointerLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--ref-opacity", "0");
    cardRef.current.style.transform =
      "perspective(1400px) rotateX(0deg) rotateY(0deg)";
  }, []);

  const titleWords = project.title.split(" ");

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group/card relative overflow-hidden rounded-[32px] border border-white/85 p-6 backdrop-blur-[20px] transition-all duration-300 sm:p-9 lg:p-11 ${
        GRADIENT_THEMES[project.gradientTheme]
      } ${
        isActive
          ? "shadow-[0_32px_75px_rgba(65,35,15,0.14),0_10px_24px_rgba(65,35,15,0.07),inset_0_1px_1px_rgba(255,255,255,0.95)]"
          : "shadow-[0_18px_45px_rgba(65,35,15,0.08)]"
      }`}
    >
      {/* Dynamic cursor-following glass reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: "var(--ref-opacity, 0)",
          background:
            "radial-gradient(560px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 213, 162, 0.26), rgba(255, 255, 255, 0.16) 35%, transparent 70%)",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* LEFT SIDE: Number, Category, Word-by-Word Title, Description, Tech, Actions */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-heading-sans text-4xl font-extrabold leading-none tracking-tight text-[#41230F]/22 select-none sm:text-5xl">
                {project.number}
              </span>
              <span className="soft-raised rounded-full px-3.5 py-1 font-tech-mono text-[10px] font-semibold tracking-[0.16em] text-[#C85C0B] uppercase">
                {project.category}
              </span>
            </div>

            <h3
              ref={titleWordsRef}
              className="font-heading-sans mt-4 flex flex-wrap gap-x-2.5 text-3xl font-extrabold leading-[1.08] tracking-tight text-[#1C1009] sm:text-4xl lg:text-[42px]"
            >
              {titleWords.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  data-word
                  className="inline-block will-change-transform"
                  style={{
                    transform: isActive
                      ? "translate3d(0,0,0)"
                      : "translate3d(0,8px,0)",
                    opacity: isActive ? 1 : 0.72,
                  }}
                >
                  {word}
                </span>
              ))}
            </h3>

            <p className="mt-4 text-sm leading-[1.68] text-[#67594D] sm:text-base">
              {project.description}
            </p>

            {/* Proposed features clearly marked as concept scope until confirmed */}
            {hasProposed && project.proposedFeatures && (
              <div className="mt-4 rounded-2xl border border-[#41230F]/10 bg-[#FFFCF8]/60 p-3.5">
                <span className="font-tech-mono block text-[10px] font-semibold tracking-[0.18em] text-[#67594D] uppercase">
                  Proposed Concept Scope
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.proposedFeatures.map((feat) => (
                    <span
                      key={feat}
                      className="rounded-full border border-[#41230F]/10 bg-[#FAF6EF] px-2.5 py-0.5 text-[11px] font-medium text-[#41230F]"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Confirmed Technology Icons */}
            {hasTech && project.technologies && (
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => {
                  const iconKey = mapTechToIcon(tech);
                  return (
                    <span
                      key={tech}
                      className="soft-raised inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-tech-mono text-[11px] font-medium text-[#41230F]"
                    >
                      {iconKey && <TechIcon icon={iconKey} className="h-3.5 w-3.5" />}
                      <span>{tech}</span>
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#41230F]/10 pt-5">
            <PremiumButton
              variant="primary"
              showArrow
              onClick={() => onOpenDetails(project)}
              className="px-5 py-2.5 text-xs sm:text-sm"
            >
              View Details
            </PremiumButton>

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
        </div>

        {/* RIGHT SIDE: Interactive 3D Device Mockup */}
        <div className="lg:col-span-7">
          <ProjectDeviceMockups
            project={project}
            isActive={isActive}
            parallaxOffset={parallaxOffset}
          />
        </div>
      </div>
    </div>
  );
}
