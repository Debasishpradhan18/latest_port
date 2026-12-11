"use client";

import { useSyncExternalStore } from "react";

function subscribeMediaQueries(callback: () => void) {
  const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  fineQuery.addEventListener("change", callback);
  motionQuery.addEventListener("change", callback);

  return () => {
    fineQuery.removeEventListener("change", callback);
    motionQuery.removeEventListener("change", callback);
  };
}

function getInteractiveSnapshot() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return fine && !reduced;
}

function getServerSnapshot() {
  return false;
}

export function useInteractiveMotion(): boolean {
  return useSyncExternalStore(
    subscribeMediaQueries,
    getInteractiveSnapshot,
    getServerSnapshot,
  );
}
