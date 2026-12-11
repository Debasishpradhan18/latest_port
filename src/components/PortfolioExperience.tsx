"use client";

import { useCallback, useEffect, useState } from "react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { About } from "./About";
import { ChapterIndicator } from "./ChapterIndicator";
import { Contact } from "./Contact";
import { CustomCursor } from "./CustomCursor";
import { Hero } from "./Hero";
import { HorizontalProjects } from "./HorizontalProjects";
import { Navigation } from "./Navigation";
import { ProjectDetails } from "./ProjectDetails";
import { SceneMode } from "./SceneMode";
import { ScrollProgress } from "./ScrollProgress";
import { SkillsCarousel } from "./SkillsCarousel";
import { TempleBackground } from "./TempleBackground";

export function PortfolioExperience() {
  const { chapters, identity } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [sceneOnly, setSceneOnly] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const navigateToChapter = useCallback(
    (chapterId: string) => {
      if (chapterId === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(chapterId);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: "smooth" });
    },
    [],
  );

  const handlePrevChapter = useCallback(() => {
    const prevIdx = Math.max(0, activeIndex - 1);
    navigateToChapter(chapters[prevIdx].id);
  }, [activeIndex, chapters, navigateToChapter]);

  const handleNextChapter = useCallback(() => {
    const nextIdx = Math.min(chapters.length - 1, activeIndex + 1);
    navigateToChapter(chapters[nextIdx].id);
  }, [activeIndex, chapters, navigateToChapter]);

  useEffect(() => {
    let rafId = 0;

    const updateMetrics = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const currentProgress = Math.max(
        0,
        Math.min(1, window.scrollY / maxScroll),
      );
      setScrollProgress(currentProgress);

      const probeY = window.innerHeight * 0.42;
      let detectedIndex = 0;

      for (let i = 0; i < chapters.length; i += 1) {
        const el = document.getElementById(chapters[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          detectedIndex = i;
        }
      }

      setActiveIndex(detectedIndex);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateMetrics);
      }
    };

    updateMetrics();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [chapters]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (sceneOnly || selectedProject) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "[") {
        e.preventDefault();
        handlePrevChapter();
      } else if (e.key === "]") {
        e.preventDefault();
        handleNextChapter();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNextChapter, handlePrevChapter, sceneOnly, selectedProject]);

  const activeChapter = chapters[activeIndex] ?? chapters[0];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <CustomCursor />

      {/* Persistent Temple Night Artwork Background */}
      <TempleBackground sceneOnly={sceneOnly} scrollProgress={scrollProgress} />

      {/* Top Hairline Scroll Progress */}
      <ScrollProgress progress={scrollProgress} hidden={sceneOnly} />

      {/* Floating Glass Navbar */}
      <Navigation
        monogram={identity.monogram}
        chapters={chapters}
        activeChapterId={activeChapter.id}
        onNavigate={navigateToChapter}
        onEnterSceneMode={() => setSceneOnly(true)}
        hidden={sceneOnly}
      />

      {/* Vertical Right Chapter Indicator */}
      <ChapterIndicator
        chapters={chapters}
        activeIndex={activeIndex}
        onNavigate={navigateToChapter}
        onPrev={handlePrevChapter}
        onNext={handleNextChapter}
        hidden={sceneOnly}
      />

      {/* Main 3D Scroll Storyline */}
      <main
        aria-hidden={sceneOnly}
        className={`relative z-10 transition-all duration-700 ease-out ${
          sceneOnly
            ? "pointer-events-none scale-[0.985] opacity-0"
            : "opacity-100"
        }`}
      >
        <Hero onNavigate={navigateToChapter} />
        <About />
        <SkillsCarousel />
        <HorizontalProjects onSelectProject={setSelectedProject} />
        <Contact onBackToTop={() => navigateToChapter("hero")} />
      </main>

      {/* Scene-Only Restore Control */}
      <SceneMode active={sceneOnly} onExit={() => setSceneOnly(false)} />

      {/* Project Details Modal */}
      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
