"use client";

import { ArrowUp, FileText, Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { portfolioData } from "@/data/portfolio";
import { PremiumButton } from "./PremiumButton";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function Contact() {
  const { contact } = portfolioData;
  const { scrollTo } = useSmoothScroll();

  const emailHref = contact.links.email?.trim()
    ? contact.links.email.startsWith("mailto:")
      ? contact.links.email
      : `mailto:${contact.links.email.trim()}`
    : "";

  const availableLinks = [
    emailHref
      ? {
          key: "email",
          label: "Email Me",
          href: emailHref,
          variant: "primary" as const,
          Icon: Mail,
          external: false,
        }
      : null,
    contact.links.linkedin?.trim()
      ? {
          key: "linkedin",
          label: "LinkedIn",
          href: contact.links.linkedin.trim(),
          variant: "secondary" as const,
          Icon: FaLinkedinIn,
          external: true,
        }
      : null,
    contact.links.github?.trim()
      ? {
          key: "github",
          label: "GitHub",
          href: contact.links.github.trim(),
          variant: "secondary" as const,
          Icon: SiGithub,
          external: true,
        }
      : null,
    contact.links.resume?.trim()
      ? {
          key: "resume",
          label: "Resume",
          href: contact.links.resume.trim(),
          variant: "secondary" as const,
          Icon: FileText,
          external: true,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section
      id="contact"
      aria-label="Get in touch"
      className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="soft-raised relative mx-auto max-w-[1280px] overflow-hidden rounded-[36px] px-7 py-14 sm:rounded-[44px] sm:px-14 sm:py-20">
        {/* Warm diffused peach & orange ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-[-6%] h-[420px] w-[420px] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(245, 138, 31, 0.34) 0%, rgba(255, 213, 162, 0.72) 48%, transparent 74%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[-6%] h-[320px] w-[320px] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 213, 162, 0.85) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-tech-mono text-xs font-medium tracking-[0.22em] text-[#847568] uppercase">
              {contact.label}
            </span>

            <h2 className="font-heading-sans mt-5 text-[clamp(2.75rem,5.2vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[#1C1009]">
              <span className="block">{contact.headingLine1}</span>
              <span className="block">{contact.headingLine2}</span>
              <span className="text-espresso-orange-gradient block pb-1">
                {contact.headingAccent}
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-[clamp(1rem,1.2vw,1.2rem)] leading-relaxed text-[#847568]">
              {contact.supportingText}
            </p>

            {availableLinks.length > 0 && (
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                {availableLinks.map(({ key, label, href, variant, Icon, external }) => (
                  <PremiumButton
                    key={key}
                    variant={variant}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="w-full sm:w-auto"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                    </span>
                  </PremiumButton>
                ))}
              </div>
            )}
          </div>

          <div className="shrink-0">
            <PremiumButton
              variant="secondary"
              onClick={() => scrollTo(0)}
              ariaLabel="Back to top"
              className="w-full sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                <ArrowUp className="h-4 w-4 text-[#F58A1F]" />
                <span>Back to Top</span>
              </span>
            </PremiumButton>
          </div>
        </div>
      </div>
    </section>
  );
}
