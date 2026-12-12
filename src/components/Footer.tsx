"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { portfolioData } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";

const emptySubscribe = () => () => {};

export function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  const { identity, contact } = portfolioData;
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="px-4 pt-2 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-5 border-t border-[#41230F]/10 pt-7 text-sm text-[#847568] sm:flex-row">
        {/* Left: Copyright */}
        <p className="text-center sm:text-left">
          © {currentYear} {identity.fullName}. All rights reserved.
        </p>

        {/* Centre: LinkedIn & GitHub icons */}
        <div className="flex items-center gap-3">
          {contact.links.linkedin && (
            <a
              href={contact.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="soft-raised flex h-9 w-9 items-center justify-center rounded-full text-[#1C1009] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#F58A1F]"
            >
              <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          {contact.links.github && (
            <a
              href={contact.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="soft-raised flex h-9 w-9 items-center justify-center rounded-full text-[#1C1009] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#F58A1F]"
            >
              <SiGithub className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Right: Back to Top */}
        <button
          type="button"
          onClick={() => scrollTo(0)}
          aria-label="Back to top"
          className="btn-secondary-tactile inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#1C1009] sm:text-sm"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#F58A1F]" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
