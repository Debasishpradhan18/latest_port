"use client";

import React, { useCallback, useRef } from "react";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
  disabled?: boolean;
  "data-cursor"?: string;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.28,
  href,
  target,
  rel,
  download,
  onClick,
  type = "button",
  ariaLabel,
  disabled = false,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const canMagnetize = useInteractiveMotion();

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!canMagnetize || disabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    },
    [canMagnetize, disabled, strength],
  );

  const handlePointerLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0px, 0px, 0px)";
  }, []);

  const baseClass =
    "relative inline-flex items-center justify-center transition-transform duration-300 ease-out will-change-transform";

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        download={download}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={ariaLabel}
        className={`${baseClass} ${className}`}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={ariaLabel}
      disabled={disabled}
      className={`${baseClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
