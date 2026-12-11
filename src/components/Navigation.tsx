"use client";

import { useEffect, useState } from "react";
import { EyeOff, Maximize2, Menu, Minimize2, X } from "lucide-react";
import type { ChapterMeta } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";

interface NavigationProps {
  monogram: string;
  chapters: ChapterMeta[];
  activeChapterId: string;
  onNavigate: (chapterId: string) => void;
  onEnterSceneMode: () => void;
  hidden?: boolean;
}

export function Navigation({
  monogram,
  chapters,
  activeChapterId,
  onNavigate,
  onEnterSceneMode,
  hidden = false,
}: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked in restricted embeds; ignore silently.
    }
  };

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`pointer-events-none fixed top-4 right-0 left-0 z-40 px-4 sm:px-6 lg:px-10 transition-all duration-500 ${
        hidden ? "-translate-y-6 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto glass-nav flex items-center justify-between rounded-full px-3 py-2 sm:px-5"
        >
          {/* Left: DP Monogram + Vermilion Hanko Seal */}
          <button
            type="button"
            onClick={() => handleLinkClick("hero")}
            className="group flex items-center gap-2.5 rounded-full px-2 py-1 text-left transition-colors"
            aria-label="Scroll to top"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#C94B3C]/65 bg-[#C94B3C]/15 font-seal-serif text-xs font-semibold tracking-wider text-[#F2F0EA] shadow-[inset_0_1px_0_rgba(245,183,107,0.22)] transition-all duration-300 group-hover:border-[#C94B3C] group-hover:bg-[#C94B3C]/25">
              {monogram}
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#C94B3C] ring-2 ring-[#05070D]"
              />
            </span>
            <span className="hidden font-tech-mono text-[11px] tracking-[0.22em] text-[#94A8BF] transition-colors group-hover:text-[#F2F0EA] sm:inline">
              NIGHT TEMPLE
            </span>
          </button>

          {/* Center: Chapter Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {chapters.map((chapter) => {
              const isActive = activeChapterId === chapter.id;
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(chapter.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-300 ${
                      isActive
                        ? "bg-[#F5B76B]/14 text-[#F5B76B] ring-1 ring-[#F5B76B]/30"
                        : "text-[#F2F0EA]/75 hover:bg-white/[0.06] hover:text-[#F2F0EA]"
                    }`}
                  >
                    {chapter.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right: Scene Mode + Fullscreen + Mobile Toggle */}
          <div className="flex items-center gap-1.5">
            <MagneticButton
              onClick={onEnterSceneMode}
              ariaLabel="View temple scene without portfolio overlay"
              className="gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#F2F0EA]/85 transition-colors hover:border-[#F5B76B]/40 hover:bg-[#F5B76B]/12 hover:text-[#F5B76B]"
            >
              <EyeOff className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View Scene</span>
            </MagneticButton>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#94A8BF] transition-colors hover:border-[#F5B76B]/35 hover:text-[#F5B76B] sm:inline-flex"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F2F0EA] transition-colors hover:border-[#F5B76B]/40 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="pointer-events-auto glass-surface mt-2.5 p-3 md:hidden animate-[fadeSlideDown_220ms_ease-out]">
            <ul className="flex flex-col gap-1">
              {chapters.map((chapter) => {
                const isActive = activeChapterId === chapter.id;
                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(chapter.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                        isActive
                          ? "bg-[#F5B76B]/14 text-[#F5B76B]"
                          : "text-[#F2F0EA]/85 hover:bg-white/[0.06]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-tech-mono text-[11px] text-[#94A8BF]">
                          {chapter.number}
                        </span>
                        <span>{chapter.label}</span>
                      </span>
                      <span className="text-xs text-[#94A8BF]/75">
                        {chapter.japanese}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
