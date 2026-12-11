"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowUp, FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SkillIcons";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { GlassCard } from "./GlassCard";
import { MagneticButton } from "./MagneticButton";

interface ContactProps {
  onBackToTop: () => void;
}

const emptySubscribe = () => () => {};

export function Contact({ onBackToTop }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  const { contact, identity } = portfolioData;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const panel = panelRef.current;
    if (!section || !panel) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel,
        { y: 36, z: -80, scale: 0.94, opacity: 0 },
        {
          y: 0,
          z: 0,
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "center 60%",
            scrub: 0.75,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const configuredLinks = [
    contact.links.email?.trim()
      ? {
          key: "email",
          label: "Email",
          href: contact.links.email.startsWith("mailto:")
            ? contact.links.email
            : `mailto:${contact.links.email}`,
          icon: Mail,
          external: false,
        }
      : null,
    contact.links.github?.trim()
      ? {
          key: "github",
          label: "GitHub",
          href: contact.links.github,
          icon: GitHubIcon,
          external: true,
        }
      : null,
    contact.links.linkedin?.trim()
      ? {
          key: "linkedin",
          label: "LinkedIn",
          href: contact.links.linkedin,
          icon: LinkedInIcon,
          external: true,
        }
      : null,
    contact.links.resume?.trim()
      ? {
          key: "resume",
          label: "Resume",
          href: contact.links.resume,
          icon: FileText,
          external: true,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Contact"
      className="pointer-events-none perspective-stage relative z-10 flex min-h-[100svh] w-full flex-col justify-between px-5 pt-28 pb-10 sm:px-8 lg:px-16"
    >
      <div className="my-auto flex w-full items-center justify-center">
        <div
          ref={panelRef}
          className="pointer-events-auto w-full max-w-2xl will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          <GlassCard className="p-8 text-center sm:p-12" tiltIntensity={4}>
            <div className="inline-flex items-center gap-2.5">
              <span className="font-tech-mono text-[11px] tracking-[0.26em] text-[#F5B76B]">
                05
              </span>
              <span className="h-[1px] w-4 bg-[#F5B76B]/50" />
              <span className="text-xs tracking-widest text-[#94A8BF]">
                {contact.japaneseLabel}
              </span>
            </div>

            <h2 className="font-display-serif mt-4 text-4xl font-medium tracking-tight text-[#F2F0EA] sm:text-5xl">
              {contact.heading}
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#94A8BF] sm:text-base">
              {contact.message}
            </p>

            {configuredLinks.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {configuredLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <MagneticButton
                      key={item.key}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-medium text-[#F2F0EA] transition-colors hover:border-[#F5B76B]/55 hover:bg-[#F5B76B]/14 hover:text-[#F5B76B]"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </MagneticButton>
                  );
                })}
              </div>
            )}

            <div className="mt-9 flex justify-center border-t border-white/10 pt-7">
              <MagneticButton
                onClick={onBackToTop}
                ariaLabel="Back to top"
                className="gap-2 rounded-full border border-[#F5B76B]/40 bg-[#F5B76B]/12 px-6 py-2.5 text-xs font-medium tracking-wider text-[#F2F0EA] uppercase transition-colors hover:border-[#F5B76B] hover:bg-[#F5B76B]/22"
              >
                <ArrowUp className="h-3.5 w-3.5 text-[#F5B76B]" />
                <span>Back to Top</span>
              </MagneticButton>
            </div>
          </GlassCard>
        </div>
      </div>

      <footer className="pointer-events-auto mx-auto mt-10 flex w-full max-w-6xl items-center justify-between border-t border-white/10 pt-6 text-xs text-[#94A8BF]/80">
        <span>
          © {currentYear} {identity.name}
        </span>
        <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#94A8BF]/65">
          {identity.title.toUpperCase()}
        </span>
      </footer>
    </section>
  );
}
