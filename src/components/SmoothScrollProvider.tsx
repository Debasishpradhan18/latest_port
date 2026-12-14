"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SmoothScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    offset?: number,
    immediate?: boolean,
  ) => void;
  stopSmoothScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: (target, offset = 0) => {
    if (typeof target === "number") {
      window.scrollTo({ top: target + offset, behavior: "smooth" });
    } else if (typeof target === "string") {
      const el = document.querySelector(target);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    } else {
      const y = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  },
  stopSmoothScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      offset = 0,
      immediate = false,
    ) => {
      const resolvePinSpacer = (
        input: string | number | HTMLElement,
      ): number | HTMLElement => {
        if (typeof input === "number") return input;
        const el =
          typeof input === "string"
            ? (document.querySelector(input) as HTMLElement | null)
            : input;
        const spacer = el?.closest(".pin-spacer") as HTMLElement | null;
        return spacer ?? el ?? 0;
      };

      const resolved = resolvePinSpacer(target);

      if (lenisRef.current) {
        if (
          resolved === 0 &&
          lenisRef.current.targetScroll === 0 &&
          window.scrollY > 10
        ) {
          window.scrollTo({
            top: 0,
            behavior: immediate ? "auto" : "smooth",
          });
          return;
        }
        lenisRef.current.scrollTo(resolved, {
          offset,
          duration: immediate ? 0 : 0.95,
          immediate,
          force: true,
        });
        return;
      }

      const behavior: ScrollBehavior = immediate ? "auto" : "smooth";
      if (typeof resolved === "number") {
        window.scrollTo({ top: resolved + offset, behavior });
      } else {
        const y = resolved.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: y, behavior });
      }
    },
    [],
  );

  const stopSmoothScroll = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(window.scrollY, { immediate: true, force: true });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, stopSmoothScroll }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
