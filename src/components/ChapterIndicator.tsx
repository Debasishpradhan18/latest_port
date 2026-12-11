"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import type { ChapterMeta } from "@/data/portfolio";

interface ChapterIndicatorProps {
  chapters: ChapterMeta[];
  activeIndex: number;
  onNavigate: (chapterId: string) => void;
  onPrev: () => void;
  onNext: () => void;
  hidden?: boolean;
}

export function ChapterIndicator({
  chapters,
  activeIndex,
  onNavigate,
  onPrev,
  onNext,
  hidden = false,
}: ChapterIndicatorProps) {
  const active = chapters[activeIndex] ?? chapters[0];
  const totalLabel = String(chapters.length).padStart(2, "0");

  return (
    <aside
      aria-label="Chapter navigation"
      className={`fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex lg:right-7 transition-all duration-500 ${
        hidden
          ? "pointer-events-none translate-x-6 opacity-0"
          : "pointer-events-auto translate-x-0 opacity-100"
      }`}
    >
      <div className="glass-nav flex flex-col items-center gap-2.5 rounded-full px-2.5 py-3.5">
        <button
          type="button"
          onClick={onPrev}
          disabled={activeIndex === 0}
          aria-label="Previous chapter"
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#94A8BF] transition-colors hover:bg-white/10 hover:text-[#F5B76B] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#94A8BF]"
        >
          <ChevronUp className="h-3.5 w-3.5" />
        </button>

        {/* Animated chapter number */}
        <div className="flex flex-col items-center py-0.5">
          <div className="font-tech-mono relative h-5 w-7 overflow-hidden text-center text-[11px] font-medium tracking-wider text-[#F5B76B]">
            <span
              key={active.number}
              className="block animate-[fadeSlideUp_320ms_ease-out]"
            >
              {active.number}
            </span>
          </div>
          <span className="h-[1px] w-3 bg-[#F2F0EA]/20 my-0.5" />
          <span className="font-tech-mono text-[10px] tracking-wider text-[#94A8BF]/80">
            {totalLabel}
          </span>
        </div>

        {/* Vertical chapter ticks */}
        <nav aria-label="Chapters" className="flex flex-col items-center gap-2 py-1">
          {chapters.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onNavigate(chapter.id)}
                aria-label={`Jump to ${chapter.label} (${chapter.number})`}
                aria-current={isActive ? "step" : undefined}
                className="group relative flex h-4 w-5 items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-4 w-1 bg-[#F5B76B] shadow-[0_0_10px_rgba(245,183,107,0.7)]"
                      : "h-1.5 w-1 bg-[#94A8BF]/45 group-hover:h-2.5 group-hover:bg-[#F2F0EA]/80"
                  }`}
                />
                <span className="font-tech-mono pointer-events-none absolute right-7 whitespace-nowrap rounded-md border border-white/10 bg-[#080C16]/90 px-2 py-0.5 text-[10px] tracking-widest text-[#F2F0EA] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                  {chapter.number} · {chapter.label}
                </span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onNext}
          disabled={activeIndex === chapters.length - 1}
          aria-label="Next chapter"
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#94A8BF] transition-colors hover:bg-white/10 hover:text-[#F5B76B] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#94A8BF]"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
