"use client";

import { useEffect, useRef } from "react";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";

interface CustomCursorProps {
  disabled?: boolean;
}

export function CustomCursor({ disabled = false }: CustomCursorProps) {
  const orbRef = useRef<HTMLDivElement>(null);
  const inkRingRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);
  const interactiveMotion = useInteractiveMotion();
  const enabled = interactiveMotion && !disabled;

  useEffect(() => {
    if (enabled) {
      document.body.classList.add("has-custom-cursor");
    } else {
      document.body.classList.remove("has-custom-cursor");
    }

    return () => {
      document.body.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    let mx = -100;
    let my = -100;
    let ox = -100;
    let oy = -100;
    let rx = -100;
    let ry = -100;
    let angle = 0;
    let visible = false;
    let hoveringInteractive = false;
    let pressed = false;
    let rafId = 0;

    const interactiveSelector =
      "a, button, [role='button'], input, textarea, select, [data-cursor='interactive']";

    const tick = () => {
      const prevRx = rx;
      const prevRy = ry;

      ox += (mx - ox) * 0.48;
      oy += (my - oy) * 0.48;
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;

      const velocity = Math.hypot(rx - prevRx, ry - prevRy);
      angle = (angle + 0.35 + Math.min(4.5, velocity * 0.25)) % 360;

      if (orbRef.current) {
        const orbScale = pressed ? 0.78 : hoveringInteractive ? 1.32 : 1;
        orbRef.current.style.opacity = visible ? "1" : "0";
        orbRef.current.style.transform = `translate3d(${ox.toFixed(2)}px, ${oy.toFixed(
          2,
        )}px, 0) translate(-50%, -50%) scale(${orbScale})`;
      }

      if (inkRingRef.current) {
        const ringScale = pressed ? 0.86 : hoveringInteractive ? 1.38 : 1;
        inkRingRef.current.style.opacity = visible ? (hoveringInteractive ? "0.95" : "0.78") : "0";
        inkRingRef.current.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(
          2,
        )}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg) scale(${ringScale})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      visible = true;
      const target = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(target?.closest(interactiveSelector));
    };

    const onDown = (e: PointerEvent) => {
      pressed = true;
      if (rippleRef.current) {
        const ripple = rippleRef.current;
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        ripple.classList.remove("animate-[cursorRipple_520ms_ease-out]");
        void ripple.offsetWidth;
        ripple.classList.add("animate-[cursorRipple_520ms_ease-out]");
      }
    };

    const onUp = () => {
      pressed = false;
    };

    const onLeave = () => {
      visible = false;
      pressed = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      {/* Trailing calligraphic ink-brush ring */}
      <div
        ref={inkRingRef}
        className="fixed top-0 left-0 h-11 w-11 will-change-transform"
        style={{ opacity: 0 }}
      >
        <svg viewBox="0 0 48 48" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="inkBrushGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5B76B" stopOpacity="0.92" />
              <stop offset="52%" stopColor="#F2F0EA" stopOpacity="0.55" />
              <stop offset="85%" stopColor="#C94B3C" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#F5B76B" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          {/* Outer tapered Enso-style brush stroke */}
          <path
            d="M 24 4.5 C 34.8 4.5 43.5 13.2 43.5 24 C 43.5 34.8 34.8 43.5 24 43.5 C 13.5 43.5 5 35.3 4.5 25 C 4.2 17.5 8.5 10.6 15.2 7.2"
            fill="none"
            stroke="url(#inkBrushGrad)"
            strokeWidth="2.1"
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 6px rgba(245, 183, 107, 0.32))",
            }}
          />
          {/* Secondary delicate dry-brush wisp */}
          <path
            d="M 29 6.2 C 36.2 8.5 41.2 14.8 42.1 22.3"
            fill="none"
            stroke="#F5B76B"
            strokeOpacity="0.4"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Inner warm lantern-glow orb */}
      <div
        ref={orbRef}
        className="fixed top-0 left-0 h-5 w-5 will-change-transform"
        style={{ opacity: 0 }}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, #FFF6E3 0%, #F5B76B 42%, rgba(201, 75, 60, 0.25) 70%, transparent 100%)",
            boxShadow:
              "0 0 14px 3px rgba(245, 183, 107, 0.65), 0 0 28px 6px rgba(245, 183, 107, 0.24)",
          }}
        />
      </div>

      {/* Click ink-gold ripple */}
      <div
        ref={rippleRef}
        className="fixed top-0 left-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F5B76B]/65 opacity-0 pointer-events-none"
      />
    </div>
  );
}
