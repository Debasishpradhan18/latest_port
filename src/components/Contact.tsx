"use client";

import React, {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub, SiGmail } from "react-icons/si";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { useInteractiveMotion } from "@/lib/useInteractiveMotion";

const ContactBackdropCanvas = dynamic(() => import("./ContactBackdropCanvas"), {
  ssr: false,
  loading: () => null,
});

class ContactWebGLBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function SocialMagneticButton({
  href,
  label,
  external,
  children,
}: {
  href: string;
  label: string;
  external: boolean;
  children: React.ReactNode;
}) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const canMagnetize = useInteractiveMotion();

  const handleMove = useCallback(
    (e: React.PointerEvent<HTMLAnchorElement>) => {
      if (!canMagnetize || !btnRef.current) return;
      const rect = btnRef.current.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
      btnRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    },
    [canMagnetize],
  );

  const handleLeave = useCallback(() => {
    if (!btnRef.current) return;
    btnRef.current.style.transform = "translate3d(0px, 0px, 0px)";
  }, []);

  return (
    <div className="group relative inline-flex flex-col items-center">
      <a
        ref={btnRef}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={label}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-white/90 bg-[#FFFCF8] text-[#1C1009] shadow-[0_14px_28px_rgba(65,35,15,0.10),0_4px_10px_rgba(65,35,15,0.06),inset_0_2px_2px_rgba(255,255,255,0.95)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#FFD5A2] hover:text-[#F58A1F] hover:shadow-[0_18px_36px_rgba(245,138,31,0.22),0_6px_14px_rgba(65,35,15,0.08),inset_0_2px_2px_rgba(255,255,255,1)] active:scale-95 will-change-transform"
      >
        {children}
      </a>
      <span
        role="tooltip"
        className="font-tech-mono pointer-events-none absolute -top-9 whitespace-nowrap rounded-full border border-white/80 bg-[#1C1009] px-2.5 py-1 text-[10px] font-medium tracking-wider text-[#FFFCF8] opacity-0 shadow-md transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        {label}
      </span>
    </div>
  );
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingLinesRef = useRef<HTMLHeadingElement>(null);
  const infoListRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const formWrapRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLFormElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const submitWrapRef = useRef<HTMLDivElement>(null);
  const formLoadedAtRef = useRef<number>(0);

  const interactive = useInteractiveMotion();
  const [inView, setInView] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isInteractingWithForm, setIsInteractingWithForm] = useState(false);

  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const { contact } = portfolioData;

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  // Pause decorative 3D canvas when offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.06 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (headingLinesRef.current) {
        const lines = headingLinesRef.current.querySelectorAll("[data-heading-line]");
        gsap.fromTo(
          lines,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              once: true,
            },
          },
        );
      }

      if (infoListRef.current) {
        const rows = infoListRef.current.querySelectorAll("[data-contact-row]");
        gsap.fromTo(
          rows,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 74%",
              once: true,
            },
          },
        );
      }

      if (socialsRef.current) {
        const icons = socialsRef.current.querySelectorAll("[data-social-item]");
        gsap.fromTo(
          icons,
          { scale: 0.75, y: 14, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              once: true,
            },
          },
        );
      }

      if (formWrapRef.current) {
        gsap.fromTo(
          formWrapRef.current,
          { x: 46, rotateY: -8, opacity: 0 },
          {
            x: 0,
            rotateY: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          },
        );
      }

      if (glowRef.current) {
        gsap.fromTo(
          glowRef.current,
          { opacity: 0.15, scale: 0.88 },
          {
            opacity: 0.8,
            scale: 1,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback copy method if Clipboard API is restricted
      const input = document.createElement("input");
      input.value = contact.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  }, [contact.email]);

  // 3D tilt on glass form (max 4 deg, disabled when interacting/typing/selecting)
  const handleFormPointerMove = useCallback(
    (e: React.PointerEvent<HTMLFormElement>) => {
      if (!interactive || isInteractingWithForm || !formCardRef.current) return;

      const selection = window.getSelection();
      if (selection && selection.toString().length > 0) return;

      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest("input, textarea, select, button, label")) {
        formCardRef.current.style.transform =
          "perspective(1200px) rotateX(0deg) rotateY(0deg)";
        return;
      }

      const rect = formCardRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / Math.max(1, rect.width);
      const py = (e.clientY - rect.top) / Math.max(1, rect.height);
      const rotateY = (px - 0.5) * 2 * 4;
      const rotateX = (0.5 - py) * 2 * 4;

      formCardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(
        2,
      )}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    },
    [interactive, isInteractingWithForm],
  );

  const resetFormTilt = useCallback(() => {
    if (!formCardRef.current) return;
    formCardRef.current.style.transform =
      "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  }, []);

  // Magnetic effect for Send Message button
  const handleSubmitMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive || submitStatus === "loading" || !submitWrapRef.current) {
        return;
      }
      const rect = submitWrapRef.current.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.1;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.1;
      submitWrapRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(
        1,
      )}px, 0)`;
    },
    [interactive, submitStatus],
  );

  const resetSubmitMagnet = useCallback(() => {
    if (!submitWrapRef.current) return;
    submitWrapRef.current.style.transform = "translate3d(0px, 0px, 0px)";
  }, []);

  const validateClient = (state: FormState): FieldErrors => {
    const errors: FieldErrors = {};
    const name = state.name.trim();
    const email = state.email.trim();
    const subject = state.subject.trim();
    const message = state.message.trim();

    if (name.length < 2 || name.length > 100) {
      errors.name = "Please enter your full name (2–100 characters).";
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 160) {
      errors.email = "Please enter a valid email address.";
    }
    if (subject.length < 2 || subject.length > 160) {
      errors.subject = "Please provide a brief subject (2–160 characters).";
    }
    if (message.length < 10 || message.length > 3000) {
      errors.message = "Message must be between 10 and 3000 characters.";
    }
    return errors;
  };

  const handleFieldChange = (
    field: keyof FormState,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field !== "website" && fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus === "error" || submitStatus === "success") {
      setSubmitStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitStatus === "loading") return;

    const errors = validateClient(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitStatus("error");
      setStatusMessage("Please check the highlighted fields before sending.");
      return;
    }

    setFieldErrors({});
    setSubmitStatus("loading");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          website: formData.website,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitStatus("error");
        setStatusMessage(
          data.error || "Unable to send your message right now. Please try again.",
        );
        return;
      }

      setSubmitStatus("success");
      setStatusMessage(
        "Thank you for reaching out. Your message has been sent to Debasish.",
      );
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
      formLoadedAtRef.current = Date.now();
    } catch {
      setSubmitStatus("error");
      setStatusMessage(
        "Network error while sending your message. Please try again.",
      );
    }
  };

  const inputBaseClass =
    "w-full rounded-[16px] border border-[#41230F]/10 bg-[#F5EFE6]/90 px-4 py-3.5 text-sm text-[#1C1009] placeholder:text-[#847568]/75 shadow-[inset_0_2px_6px_rgba(65,35,15,0.07),inset_0_-1px_1px_rgba(255,255,255,0.85)] transition-all duration-200 focus:border-[#F58A1F] focus:bg-[#FFFCF8] focus:outline-none focus:ring-2 focus:ring-[#F58A1F]/20 sm:text-[15px]";

  const fallback3D = (
    <div aria-hidden="true" className="relative h-full w-full">
      <div className="absolute top-6 right-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#FFD5A2] to-[#F58A1F]/70 opacity-65 blur-[1px]" />
      <div className="absolute bottom-10 left-8 h-36 w-36 rounded-full border-[10px] border-white/75 opacity-60" />
    </div>
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Get in touch"
      className="px-4 pt-12 pb-8 sm:px-6 sm:pt-18 sm:pb-12 lg:px-8"
      style={{ perspective: "1200px" }}
    >
      <div className="soft-raised relative mx-auto max-w-[1280px] overflow-hidden rounded-[36px] px-6 py-12 sm:rounded-[44px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        {/* Warm diffused peach & orange ambient glows */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-[-8%] h-[460px] w-[460px] rounded-full opacity-75 blur-3xl"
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

        {/* Balanced Two-Column Grid: 48% Left / 52% Right */}
        <div className="relative z-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-[48fr_52fr] lg:items-center lg:gap-12">
          {/* LEFT SIDE — Heading, Contact Information, Social Buttons */}
          <div className="flex flex-col">
            <span className="font-tech-mono text-xs font-semibold tracking-[0.22em] text-[#67594D] uppercase">
              {contact.label}
            </span>

            <h2
              ref={headingLinesRef}
              className="font-heading-sans mt-4 text-[clamp(2.65rem,4.9vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[#1C1009]"
            >
              <span data-heading-line className="block">
                {contact.headingLine1}
              </span>
              <span data-heading-line className="block">
                {contact.headingLine2}
              </span>
              <span
                data-heading-line
                className="text-espresso-orange-gradient block pb-1"
              >
                {contact.headingAccent}
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-[clamp(1rem,1.15vw,1.15rem)] leading-[1.65] text-[#67594D]">
              {contact.supportingText}
            </p>

            {/* Three Contact Info Rows */}
            <div ref={infoListRef} className="mt-9 space-y-4">
              {/* Email Row */}
              <div
                data-contact-row
                className="group relative flex items-center justify-between gap-3 rounded-[22px] border border-white/85 bg-[#FFFCF8]/72 p-4 shadow-[0_12px_28px_rgba(65,35,15,0.06),inset_0_1px_1px_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFD5A2] hover:shadow-[0_16px_34px_rgba(65,35,15,0.09)]"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="soft-raised flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[#1C1009] transition-colors duration-300 group-hover:text-[#F58A1F]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-tech-mono block text-[10px] font-medium tracking-[0.2em] text-[#847568] uppercase">
                      EMAIL
                    </span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-0.5 block truncate text-sm font-semibold text-[#1C1009] transition-colors hover:text-[#F58A1F] sm:text-[15px]"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="relative flex shrink-0 items-center">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="soft-raised flex h-10 w-10 items-center justify-center rounded-full text-[#41230F] transition-all duration-200 hover:scale-105 hover:text-[#F58A1F] active:scale-95"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-[#13AA52] transition-transform duration-200 scale-110" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>

                  {copiedEmail && (
                    <span
                      role="status"
                      className="font-tech-mono absolute -top-9 right-0 whitespace-nowrap rounded-full bg-[#1C1009] px-3 py-1 text-[10px] font-medium tracking-wide text-[#FFFCF8] shadow-lg"
                    >
                      Email copied!
                    </span>
                  )}
                </div>
              </div>

              {/* Phone Row */}
              <div
                data-contact-row
                className="group flex items-center gap-4 rounded-[22px] border border-white/85 bg-[#FFFCF8]/72 p-4 shadow-[0_12px_28px_rgba(65,35,15,0.06),inset_0_1px_1px_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFD5A2] hover:shadow-[0_16px_34px_rgba(65,35,15,0.09)]"
              >
                <span className="soft-raised flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[#1C1009] transition-colors duration-300 group-hover:text-[#F58A1F]">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <span className="font-tech-mono block text-[10px] font-medium tracking-[0.2em] text-[#847568] uppercase">
                    PHONE
                  </span>
                  <a
                    href={contact.phoneHref}
                    className="mt-0.5 block text-sm font-semibold text-[#1C1009] transition-colors hover:text-[#F58A1F] sm:text-[15px]"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              {/* Location Row */}
              <div
                data-contact-row
                className="group flex items-center gap-4 rounded-[22px] border border-white/85 bg-[#FFFCF8]/72 p-4 shadow-[0_12px_28px_rgba(65,35,15,0.06),inset_0_1px_1px_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFD5A2] hover:shadow-[0_16px_34px_rgba(65,35,15,0.09)]"
              >
                <span className="soft-raised flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[#1C1009] transition-colors duration-300 group-hover:text-[#F58A1F]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <span className="font-tech-mono block text-[10px] font-medium tracking-[0.2em] text-[#847568] uppercase">
                    LOCATION
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-[#1C1009] sm:text-[15px]">
                    {contact.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Circular 3D Buttons */}
            <div
              ref={socialsRef}
              className="mt-8 flex flex-wrap items-center gap-4 pt-1"
            >
              {contact.links.linkedin && (
                <div data-social-item>
                  <SocialMagneticButton
                    href={contact.links.linkedin}
                    label="LinkedIn"
                    external
                  >
                    <FaLinkedinIn className="h-5 w-5" aria-hidden="true" />
                  </SocialMagneticButton>
                </div>
              )}

              {contact.links.github && (
                <div data-social-item>
                  <SocialMagneticButton
                    href={contact.links.github}
                    label="GitHub"
                    external
                  >
                    <SiGithub className="h-5 w-5" aria-hidden="true" />
                  </SocialMagneticButton>
                </div>
              )}

              {contact.email && (
                <div data-social-item>
                  <SocialMagneticButton
                    href={`mailto:${contact.email}`}
                    label="Email"
                    external={false}
                  >
                    <SiGmail className="h-5 w-5" aria-hidden="true" />
                  </SocialMagneticButton>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SIDE — Subtle 3D Backdrop + Floating Glassmorphism Contact Form */}
          <div
            id="contact-form"
            ref={formWrapRef}
            className="relative scroll-mt-28 will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Ambient orange glow behind form */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-[44px] opacity-65 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle at 60% 35%, rgba(245, 138, 31, 0.24) 0%, rgba(255, 213, 162, 0.48) 46%, transparent 76%)",
              }}
            />

            {/* Floating decorative 3D elements strictly behind the form */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 z-0 overflow-visible opacity-90"
            >
              <ContactWebGLBoundary fallback={fallback3D}>
                <ContactBackdropCanvas active={inView && interactive} />
              </ContactWebGLBoundary>
            </div>

            {/* Frosted Glass Contact Form */}
            <form
              ref={formCardRef}
              noValidate
              onSubmit={handleSubmit}
              onPointerMove={handleFormPointerMove}
              onPointerLeave={resetFormTilt}
              onFocusCapture={() => {
                setIsInteractingWithForm(true);
                resetFormTilt();
              }}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setIsInteractingWithForm(false);
                }
              }}
              className="relative z-10 rounded-[32px] border border-white/85 p-6 transition-transform duration-300 ease-out sm:p-9"
              style={{
                background: "rgba(255, 252, 248, 0.65)",
                backdropFilter: "blur(24px) saturate(150%)",
                WebkitBackdropFilter: "blur(24px) saturate(150%)",
                boxShadow:
                  "0 25px 60px rgba(65, 35, 15, 0.12), 0 8px 20px rgba(65, 35, 15, 0.06), inset 0 2px 2px rgba(255, 255, 255, 0.9)",
              }}
            >
              <div className="mb-6">
                <h3 className="font-heading-sans text-2xl font-extrabold tracking-tight text-[#1C1009] sm:text-[28px]">
                  {contact.formHeading}
                </h3>
                <p className="mt-1.5 text-sm text-[#67594D] sm:text-[15px]">
                  {contact.formSubheading}
                </p>
              </div>

              {/* Honeypot field for spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => handleFieldChange("website", e.target.value)}
                />
              </div>

              <div className="space-y-4">
                {/* 01. Full Name */}
                <div className="group">
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#41230F] transition-colors group-focus-within:text-[#C85C0B]"
                  >
                    <span className="font-tech-mono text-[10px] text-[#F58A1F]">
                      01
                    </span>
                    <span>Full Name</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? "contact-name-error" : undefined
                    }
                    className={`${inputBaseClass} ${
                      fieldErrors.name ? "border-[#C94B3C]" : ""
                    }`}
                  />
                  {fieldErrors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B83B2E]"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                {/* 02. Email Address */}
                <div className="group">
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#41230F] transition-colors group-focus-within:text-[#C85C0B]"
                  >
                    <span className="font-tech-mono text-[10px] text-[#F58A1F]">
                      02
                    </span>
                    <span>Email Address</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? "contact-email-error" : undefined
                    }
                    className={`${inputBaseClass} ${
                      fieldErrors.email ? "border-[#C94B3C]" : ""
                    }`}
                  />
                  {fieldErrors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B83B2E]"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                {/* 03. Subject */}
                <div className="group">
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#41230F] transition-colors group-focus-within:text-[#C85C0B]"
                  >
                    <span className="font-tech-mono text-[10px] text-[#F58A1F]">
                      03
                    </span>
                    <span>Subject</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={160}
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={(e) => handleFieldChange("subject", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={
                      fieldErrors.subject ? "contact-subject-error" : undefined
                    }
                    className={`${inputBaseClass} ${
                      fieldErrors.subject ? "border-[#C94B3C]" : ""
                    }`}
                  />
                  {fieldErrors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B83B2E]"
                    >
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                {/* 04. Message */}
                <div className="group">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#41230F] transition-colors group-focus-within:text-[#C85C0B]"
                  >
                    <span className="font-tech-mono text-[10px] text-[#F58A1F]">
                      04
                    </span>
                    <span>Message</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    maxLength={3000}
                    placeholder="Tell me about your idea or opportunity..."
                    value={formData.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "contact-message-error" : undefined
                    }
                    className={`${inputBaseClass} min-h-[130px] resize-y ${
                      fieldErrors.message ? "border-[#C94B3C]" : ""
                    }`}
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B83B2E]"
                    >
                      {fieldErrors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Status Banner */}
              {statusMessage && (
                <div
                  role={submitStatus === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`mt-4 flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium animate-[fadeSlideUp_260ms_ease-out] sm:text-sm ${
                    submitStatus === "success"
                      ? "border-[#13AA52]/30 bg-[#13AA52]/10 text-[#155E34]"
                      : "border-[#C94B3C]/30 bg-[#C94B3C]/10 text-[#8F261A]"
                  }`}
                >
                  {submitStatus === "success" ? (
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#13AA52]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C94B3C]" />
                  )}
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* 05. Full-width Glossy Orange Submit Button */}
              <div
                ref={submitWrapRef}
                onPointerMove={handleSubmitMove}
                onPointerLeave={resetSubmitMagnet}
                className="mt-6 transition-transform duration-300 ease-out will-change-transform"
              >
                <button
                  type="submit"
                  disabled={submitStatus === "loading"}
                  className="btn-primary-tactile group flex w-full items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold tracking-tight text-[#1C1009] disabled:cursor-not-allowed disabled:opacity-80 sm:text-base"
                >
                  {submitStatus === "loading" ? (
                    <>
                      <Loader2 className="relative z-10 h-4 w-4 animate-spin" />
                      <span className="relative z-10">Sending...</span>
                    </>
                  ) : submitStatus === "success" ? (
                    <>
                      <Check className="relative z-10 h-4 w-4" />
                      <span className="relative z-10">Message Sent!</span>
                    </>
                  ) : submitStatus === "error" ? (
                    <>
                      <span className="relative z-10">Try Again</span>
                      <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  ) : (
                    <>
                      <span className="relative z-10">Send Message</span>
                      <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
