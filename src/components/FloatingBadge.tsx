"use client";

import React from "react";

interface FloatingBadgeProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function FloatingBadge({
  children,
  className = "",
  style,
}: FloatingBadgeProps) {
  return (
    <div
      style={style}
      className={`luxury-glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-[#1C1009] transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
