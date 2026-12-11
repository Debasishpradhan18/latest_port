"use client";

import { useEffect, useRef } from "react";
import { TempleNightScene } from "@designcodeio/threeui";
import "@designcodeio/threeui/style.css";

interface TempleBackgroundProps {
  sceneOnly: boolean;
}

export function TempleBackground({ sceneOnly }: TempleBackgroundProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const forwardPointer = (event: PointerEvent) => {
      const canvas = frame.querySelector<HTMLCanvasElement>(".temple-night-canvas");
      if (!canvas || event.target === canvas) return;

      canvas.dispatchEvent(
        new PointerEvent("pointermove", {
          clientX: event.clientX,
          clientY: event.clientY,
          pointerId: event.pointerId,
          pointerType: event.pointerType,
          bubbles: false,
          cancelable: false,
        }),
      );
    };

    const clearPointer = () => {
      const canvas = frame.querySelector<HTMLCanvasElement>(".temple-night-canvas");
      if (!canvas) return;
      canvas.dispatchEvent(new PointerEvent("pointerleave", { bubbles: false }));
    };

    window.addEventListener("pointermove", forwardPointer, { passive: true });
    document.addEventListener("mouseleave", clearPointer, { passive: true });

    return () => {
      window.removeEventListener("pointermove", forwardPointer);
      document.removeEventListener("mouseleave", clearPointer);
    };
  }, []);

  return (
    <>
      <div ref={frameRef} className="shader-frame" aria-hidden={!sceneOnly}>
        <TempleNightScene variant="temple-night" />
      </div>
      <div
        className={`temple-atmospheric-vignette${sceneOnly ? " is-scene-only" : ""}`}
        aria-hidden="true"
      />
    </>
  );
}
