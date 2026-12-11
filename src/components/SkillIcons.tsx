import React from "react";
import type { SkillIconKey } from "@/data/portfolio";

interface SkillIconProps {
  icon: SkillIconKey;
  className?: string;
}

export function SkillIcon({ icon, className = "h-8 w-8" }: SkillIconProps) {
  switch (icon) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.91 2C7.34 2 7.63 3.98 7.63 3.98l.01 2.05h4.35v.62H5.9S3 6.32 3 10.9c0 4.57 2.54 4.41 2.54 4.41h1.51v-2.12s-.08-2.54 2.5-2.54h4.31s2.42.04 2.42-2.34V4.39S16.64 2 11.91 2Zm-2.4 1.38a.78.78 0 1 1 0 1.56.78.78 0 0 1 0-1.56Z"
          />
          <path
            fill="#FFD43B"
            d="M12.09 22c4.57 0 4.28-1.98 4.28-1.98l-.01-2.05h-4.35v-.62h6.09S21 17.68 21 13.1c0-4.57-2.54-4.41-2.54-4.41h-1.51v2.12s.08 2.54-2.5 2.54h-4.31s-2.42-.04-2.42 2.34v3.92S7.36 22 12.09 22Zm2.4-1.38a.78.78 0 1 1 0-1.56.78.78 0 0 1 0 1.56Z"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            fill="#0A0D14"
            d="M12.66 17.65c.46.81 1.07 1.38 2.13 1.38 1.02 0 1.66-.51 1.66-1.22 0-.85-.67-1.15-1.79-1.64l-.61-.26c-1.77-.76-2.95-1.7-2.95-3.7 0-1.84 1.4-3.25 3.59-3.25 1.56 0 2.68.54 3.48 1.96l-1.9 1.22c-.42-.76-.87-1.05-1.58-1.05-.72 0-1.17.46-1.17 1.05 0 .74.46 1.04 1.51 1.49l.61.26c2.09.9 3.27 1.81 3.27 3.87 0 2.21-1.74 3.43-4.08 3.43-2.29 0-3.76-1.09-4.48-2.51l2.31-1.03Zm-6.85.2c.36.64.69 1.18 1.48 1.18.76 0 1.24-.3 1.24-1.46V9.13h2.31v8.49c0 2.57-1.51 3.74-3.71 3.74-1.99 0-3.15-1.03-3.74-2.27l2.42-1.24Z"
          />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.25">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="4"
            fill="rgba(242, 240, 234, 0.08)"
            stroke="rgba(242, 240, 234, 0.25)"
            strokeWidth="1"
          />
          <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fill="#F2F0EA"
            fontSize="9.2"
            fontFamily="var(--font-mono), monospace"
            fontWeight="500"
            letterSpacing="-0.5"
          >
            ex
          </text>
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="#5EB5D7"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 16.5c1.8-4.8 4.4-8.6 8.3-10.2 1.7-.7 3.6-.3 4.8.8.9.8 1.5 2 1.9 3.3l-1.9.7c-.6-.9-1.4-1.5-2.5-1.5-1.7 0-3.2 1.5-3.8 3.6-.5 1.8.1 3.7 1.7 4.7 1.1.7 2.5.8 3.9.4m-9.9-6.6c1.2-.5 2.6-.1 3.4.9m5.2-6.1.9-1.8m1.6 2.8 1.7-.8"
          />
          <circle cx="15.4" cy="8.2" r="0.85" fill="#F5B76B" />
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#47A248"
            d="M12.38 2.3s3.92 4.33 4.02 9.48c.08 4.18-2.34 7.01-3.57 8.13l-.43.39-.44-.39c-1.23-1.12-3.65-3.95-3.57-8.13.1-5.15 3.99-9.48 3.99-9.48Z"
          />
          <path
            fill="#88D684"
            d="M12.38 2.3v17.99l-.42-.38c-1.23-1.12-3.65-3.95-3.57-8.13.1-5.15 3.99-9.48 3.99-9.48Z"
            opacity="0.38"
          />
          <path
            stroke="#B9C4CE"
            strokeWidth="1.2"
            strokeLinecap="round"
            d="M12.38 18.6v3.1"
          />
        </svg>
      );

    case "dsa":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g
            stroke="#F5B76B"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.8"
          >
            <line x1="12" y1="5.5" x2="6.2" y2="11.5" />
            <line x1="12" y1="5.5" x2="17.8" y2="11.5" />
            <line x1="6.2" y1="11.5" x2="4.4" y2="18.2" />
            <line x1="6.2" y1="11.5" x2="9.6" y2="18.2" />
            <line x1="17.8" y1="11.5" x2="14.4" y2="18.2" />
            <line x1="17.8" y1="11.5" x2="19.6" y2="18.2" />
          </g>
          <circle cx="12" cy="5.2" r="2.1" fill="#F5B76B" />
          <circle cx="6.2" cy="11.5" r="1.8" fill="#F2F0EA" />
          <circle cx="17.8" cy="11.5" r="1.8" fill="#F2F0EA" />
          <circle cx="4.4" cy="18.2" r="1.4" fill="#94A8BF" />
          <circle cx="9.6" cy="18.2" r="1.4" fill="#94A8BF" />
          <circle cx="14.4" cy="18.2" r="1.4" fill="#94A8BF" />
          <circle cx="19.6" cy="18.2" r="1.4" fill="#94A8BF" />
        </svg>
      );
  }
}

export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}
