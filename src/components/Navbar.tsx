"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PremiumButton } from "./PremiumButton";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function Navbar({ resumeUrl }: { resumeUrl?: string | null }) {
  const { identity, navigation, contact } = portfolioData;
  const { scrollTo } = useSmoothScroll();

  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  const resolvedResume =
    resumeUrl?.trim() || contact.links.resume?.trim() || "";
  const hasResume = Boolean(resolvedResume);

  useEffect(() => {
    let rafId = 0;

    const updateNav = () => {
      rafId = 0;
      setScrolled(window.scrollY > 36);

      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 48;
      if (atBottom && navigation.length > 0) {
        setActiveId(navigation[navigation.length - 1].id);
        return;
      }

      const probeY = window.innerHeight * 0.45;
      let current = navigation[0]?.id ?? "hero";
      for (const item of navigation) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateNav);
    };

    updateNav();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [navigation]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (id === "hero") {
      scrollTo(0);
    } else if (id === "projects") {
      const projectsEl = document.getElementById("projects");
      const spacerEl = projectsEl?.closest(".pin-spacer") as HTMLElement | null;
      scrollTo(spacerEl ?? projectsEl ?? `#${id}`, 0);
    } else {
      scrollTo(`#${id}`, -88);
    }
  };

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className={`mx-auto transition-all duration-500 ease-out ${
          scrolled ? "max-w-[980px]" : "max-w-[1280px]"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto flex items-center justify-between rounded-full transition-all duration-500 ease-out ${
            scrolled
              ? "bg-[#FFFCF8]/78 px-4 py-2.5 backdrop-blur-[20px] backdrop-saturate-[145%] border border-white/85 shadow-[0_18px_42px_rgba(65,35,15,0.10),0_4px_12px_rgba(65,35,15,0.06),inset_0_1px_1px_rgba(255,255,255,0.95)]"
              : "bg-transparent px-2 py-3 border border-transparent"
          }`}
        >
          {/* Left: DP Monogram + Debasish Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            className="group flex items-center gap-2.5 rounded-full pr-2 text-left"
            aria-label="Go to top"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#41230F] to-[#1C1009] font-heading-sans text-xs font-extrabold tracking-wider text-[#FFFCF8] shadow-[0_8px_18px_rgba(65,35,15,0.2),inset_0_1px_1px_rgba(255,255,255,0.28)] transition-transform duration-300 group-hover:scale-105">
              {identity.monogram}
            </span>
            <span className="font-heading-sans text-base font-bold tracking-tight text-[#1C1009]">
              {identity.wordmark}
            </span>
          </button>

          {/* Centre: Navigation Links */}
          <ul
            className={`hidden items-center gap-1 rounded-full p-1 transition-all duration-500 md:flex ${
              scrolled
                ? "bg-[#F3EDE4]/75 shadow-[inset_0_2px_5px_rgba(65,35,15,0.06)]"
                : "bg-[#FFFCF8]/70 backdrop-blur-md border border-white/80 shadow-[0_8px_22px_rgba(65,35,15,0.06)]"
            }`}
          >
            {navigation.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-[#1C1009] text-[#FFFCF8] shadow-[0_6px_14px_rgba(28,16,9,0.22)]"
                        : "text-[#67594D] hover:text-[#1C1009]"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right: Download Resume (when available) + Mobile Toggle */}
          <div className="flex items-center gap-2">
            {hasResume ? (
              <div className="hidden md:block">
                <PremiumButton
                  variant="primary"
                  href={resolvedResume}
                  download="Debasish_Pradhan_Resume.pdf"
                  className="px-5 py-2.5 text-xs sm:text-xs"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Download className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                    <span>Download Resume</span>
                  </span>
                </PremiumButton>
              </div>
            ) : (
              <div className="hidden md:block">
                <PremiumButton
                  variant="secondary"
                  onClick={() => handleNavClick("contact-form")}
                  className="px-5 py-2.5 text-xs sm:text-xs"
                >
                  Let&apos;s Talk
                </PremiumButton>
              </div>
            )}

            {/* Mobile Raised Circular Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="soft-raised flex h-10 w-10 items-center justify-center rounded-full text-[#1C1009] transition-transform duration-200 active:scale-95 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4 transition-transform duration-300 rotate-90" />
              ) : (
                <Menu className="h-4 w-4 transition-transform duration-300" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Expanding Glass Menu */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
            mobileOpen
              ? "mt-3 max-h-[420px] opacity-100"
              : "pointer-events-none mt-0 max-h-0 opacity-0"
          }`}
        >
          <div className="luxury-glass p-4">
            <ul className="flex flex-col gap-1.5">
              {navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-[#1C1009] text-[#FFFCF8]"
                          : "text-[#1C1009]/80 hover:bg-[#F3EDE4]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#F58A1F]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            {hasResume && (
              <div className="mt-3 border-t border-[#41230F]/10 pt-3">
                <PremiumButton
                  variant="primary"
                  href={resolvedResume}
                  download="Debasish_Pradhan_Resume.pdf"
                  className="w-full justify-center"
                >
                  <span className="inline-flex items-center gap-2">
                    <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                    <span>Download Resume</span>
                  </span>
                </PremiumButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
