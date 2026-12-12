"use client";

import React, { useCallback, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";

interface PremiumButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  showArrow?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

export function PremiumButton({
  children,
  variant = "primary",
  showArrow = false,
  href,
  target,
  rel,
  download,
  onClick,
  type = "button",
  className = "",
  ariaLabel,
  disabled = false,
}: PremiumButtonProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const canMagnetize = useInteractiveMotion();

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLSpanElement>) => {
      if (!canMagnetize || disabled || !wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      wrapRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    },
    [canMagnetize, disabled],
  );

  const handlePointerLeave = useCallback(() => {
    if (!wrapRef.current) return;
    wrapRef.current.style.transform = "translate3d(0px, 0px, 0px)";
  }, []);

  const variantClasses =
    variant === "primary"
      ? "btn-primary-tactile"
      : "btn-secondary-tactile";

  const sharedClasses = `group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-tight sm:text-[15px] ${variantClasses} ${className}`;

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
      )}
    </>
  );

  return (
    <span
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-flex transition-transform duration-300 ease-out will-change-transform"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          download={download}
          onClick={onClick}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          disabled={disabled}
          className={sharedClasses}
        >
          {content}
        </button>
      )}
    </span>
  );
}
