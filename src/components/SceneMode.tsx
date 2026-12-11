"use client";

import { useEffect } from "react";
import { Eye, Sparkles } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

interface SceneModeProps {
  active: boolean;
  onExit: () => void;
}

export function SceneMode({ active, onExit }: SceneModeProps) {
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onExit();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active, onExit]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-7 z-50 flex flex-col items-center gap-2.5 px-4">
      <div className="pointer-events-auto glass-nav flex items-center gap-3 rounded-full px-4 py-2 text-xs text-[#F2F0EA]/90 animate-[fadeSlideUp_350ms_ease-out]">
        <span className="inline-flex items-center gap-1.5 font-tech-mono text-[11px] tracking-wider text-[#94A8BF]">
          <Sparkles className="h-3.5 w-3.5 text-[#F5B76B]" />
          TEMPLE NIGHT SCENE
        </span>
        <span className="h-3.5 w-[1px] bg-white/15" />
        <MagneticButton
          onClick={onExit}
          ariaLabel="Restore portfolio interface"
          className="gap-2 rounded-full bg-[#F5B76B]/15 px-3.5 py-1.5 text-xs font-medium text-[#F5B76B] ring-1 ring-[#F5B76B]/35 transition-colors hover:bg-[#F5B76B]/25 hover:text-[#F2F0EA]"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Restore Interface</span>
          <kbd className="font-tech-mono hidden rounded bg-black/35 px-1.5 py-0.5 text-[10px] text-[#F2F0EA]/70 sm:inline">
            Esc
          </kbd>
        </MagneticButton>
      </div>
    </div>
  );
}
