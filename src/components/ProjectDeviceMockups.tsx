"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowDownLeft, ArrowUpRight, PiggyBank, Wallet } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectDeviceMockupsProps {
  project: ProjectItem;
  isActive: boolean;
  parallaxOffset?: number;
}

const DONUT_CATEGORIES = [
  { id: "housing", label: "Housing", color: "#41230F", dash: "95 220", offset: 0 },
  { id: "food", label: "Food & Dining", color: "#F58A1F", dash: "68 220", offset: -98 },
  { id: "transport", label: "Transport", color: "#FFB668", dash: "44 220", offset: -169 },
  { id: "savings", label: "Savings", color: "#1C1009", dash: "58 220", offset: -216 },
];

export function ProjectDeviceMockups({
  project,
  isActive,
  parallaxOffset = 0,
}: ProjectDeviceMockupsProps) {
  const [selectedSlice, setSelectedSlice] = useState(0);

  const hasScreenshot = Boolean(
    project.screenshotUrl && project.screenshotUrl.trim(),
  );

  if (hasScreenshot && project.screenshotUrl) {
    return (
      <div className="relative flex h-[250px] w-full items-center justify-center sm:h-[310px] md:h-[clamp(260px,42dvh,390px)]">
        <div
          className="relative h-full w-full overflow-hidden rounded-[26px] border border-white/85 bg-[#FFFCF8] p-2 shadow-[0_32px_70px_rgba(65,35,15,0.18)] transition-transform duration-500 ease-out group-hover/card:scale-[1.02]"
          style={{
            transform: `perspective(1200px) rotateY(${isActive ? "-4deg" : "-9deg"}) rotateX(2deg) translate3d(${(
              parallaxOffset * 0.6
            ).toFixed(1)}px, 0, 0)`,
          }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[20px]">
            <Image
              src={project.screenshotUrl}
              alt={`${project.title} preview`}
              width={900}
              height={580}
              unoptimized
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/card:scale-105"
            />
          </div>
        </div>
      </div>
    );
  }

  /* 01 — ERP System: Floating Desktop Dashboard Mockup */
  if (project.mockupType === "erp-dashboard") {
    const barHeights = [42, 68, 55, 86, 62, 92, 74];
    return (
      <div
        className="relative flex w-full items-center justify-center py-2 sm:h-[320px] sm:py-0 md:h-[clamp(265px,42dvh,395px)]"
        style={{ perspective: "1300px" }}
      >
        {/* Floating Desktop Window */}
        <div
          className="relative w-full max-w-[520px] rounded-[24px] border border-white/90 bg-[#FFFCF8]/92 p-3.5 shadow-[0_34px_75px_rgba(65,35,15,0.16),inset_0_1px_1px_rgba(255,255,255,1)] transition-transform duration-500 ease-out group-hover/card:scale-[1.02] sm:p-4 lg:p-5"
          style={{
            transform: `rotateY(${isActive ? "-6deg" : "-12deg"}) rotateX(4deg) translate3d(${(
              parallaxOffset * 0.55
            ).toFixed(1)}px, 0, 0)`,
          }}
        >
          {/* Window chrome */}
          <div className="flex items-center justify-between border-b border-[#41230F]/10 pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#41230F]/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F58A1F]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFD5A2]" />
            </div>
            <span className="font-tech-mono rounded-full bg-[#F3EDE4] px-3 py-0.5 text-[9px] font-semibold tracking-[0.16em] text-[#67594D] uppercase">
              Concept Preview
            </span>
          </div>

          {/* Dashboard Body */}
          <div className="mt-4 grid grid-cols-12 gap-3">
            {/* Sidebar */}
            <div className="col-span-3 hidden space-y-2 rounded-2xl bg-[#F3EDE4]/85 p-3 sm:block">
              <div className="h-2.5 w-14 rounded-full bg-[#41230F]/80" />
              <div className="mt-3 space-y-2">
                <div className="h-6 rounded-lg bg-gradient-to-r from-[#FFA743]/35 to-[#F58A1F]/20" />
                <div className="h-5 rounded-lg bg-white/75" />
                <div className="h-5 rounded-lg bg-white/75" />
                <div className="h-5 rounded-lg bg-white/75" />
              </div>
            </div>

            {/* Charts + Table */}
            <div className="col-span-12 space-y-3 sm:col-span-9">
              <div className="rounded-2xl border border-[#41230F]/8 bg-[#FAF6EF] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-tech-mono text-[9px] font-semibold tracking-wider text-[#67594D] uppercase">
                    Resource Overview
                  </span>
                  <span className="h-2 w-10 rounded-full bg-[#F58A1F]/40" />
                </div>
                <div className="mt-2.5 flex h-[clamp(56px,9.5dvh,80px)] items-end gap-2">
                  {barHeights.map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-[#F58A1F] to-[#FFD5A2] transition-all duration-700 ease-out"
                      style={{
                        height: isActive ? `${h}%` : "24%",
                        transitionDelay: `${i * 55}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Structured Table Preview */}
              <div className="space-y-1.5 rounded-2xl border border-[#41230F]/8 bg-[#FFFCF8] p-3">
                {[0, 1, 2].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-lg bg-[#F3EDE4]/60 px-3 py-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#F58A1F]" />
                      <span className="h-2 w-20 rounded-full bg-[#41230F]/35" />
                    </div>
                    <span className="h-2 w-12 rounded-full bg-[#67594D]/25" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Floating Glass Info Card */}
        <div
          className="luxury-glass pointer-events-none absolute -bottom-1 right-2 z-20 hidden px-4 py-3 sm:block"
          style={{
            transform: `translate3d(${(parallaxOffset * -0.45).toFixed(1)}px, 0, 40px)`,
          }}
        >
          <span className="font-tech-mono block text-[9px] font-semibold tracking-[0.18em] text-[#C85C0B] uppercase">
            ERP Interface
          </span>
          <span className="font-heading-sans text-xs font-bold text-[#1C1009]">
            Modular Dashboard Preview
          </span>
        </div>
      </div>
    );
  }

  /* 02 — Aurix: Futuristic Glass Interface & Abstract 3D Artwork */
  if (project.mockupType === "aurix-futuristic") {
    return (
      <div
        className="relative flex w-full items-center justify-center py-2 sm:h-[320px] sm:py-0 md:h-[clamp(265px,42dvh,395px)]"
        style={{ perspective: "1300px" }}
      >
        <div
          className="relative flex h-[245px] w-full max-w-[510px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#FFD5A2]/30 bg-gradient-to-br from-[#1C1009] via-[#2E170B] to-[#41230F] p-4 text-[#FFFCF8] shadow-[0_34px_80px_rgba(28,16,9,0.34),inset_0_1px_1px_rgba(255,213,162,0.28)] transition-transform duration-500 ease-out group-hover/card:scale-[1.02] sm:h-[300px] sm:p-5 md:h-[clamp(250px,38dvh,340px)]"
          style={{
            transform: `rotateY(${isActive ? "-6deg" : "-12deg"}) rotateX(4deg) translate3d(${(
              parallaxOffset * 0.55
            ).toFixed(1)}px, 0, 0)`,
          }}
        >
          {/* Ambient radial glow + perspective grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255, 213, 162, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 213, 162, 0.14) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(245, 138, 31, 0.65) 0%, rgba(255, 213, 162, 0.14) 52%, transparent 74%)",
            }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#FFD5A2] uppercase">
              AURIX // SYSTEM
            </span>
            <span className="font-tech-mono rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-[9px] tracking-[0.16em] text-[#FFFCF8] uppercase backdrop-blur-md">
              Concept Preview
            </span>
          </div>

          {/* Layered 3D Glass Rings & Core */}
          <div className="relative z-10 my-auto flex items-center justify-center">
            <div className="relative flex h-[clamp(112px,18dvh,168px)] w-[clamp(112px,18dvh,168px)] items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[#FFD5A2]/45 shadow-[0_0_40px_rgba(245,138,31,0.28)] animate-[softFloat_6s_ease-in-out_infinite]" />
              <div className="absolute inset-3.5 rotate-45 rounded-[24px] border border-white/25 bg-white/[0.08] backdrop-blur-xl" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FFD5A2]/50 bg-gradient-to-br from-[#FFA743] to-[#F58218] shadow-[0_14px_32px_rgba(245,138,31,0.45)] sm:h-20 sm:w-20">
                <span className="font-heading-sans text-xl font-extrabold text-[#1C1009] sm:text-2xl">
                  AX
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/12 pt-3 font-tech-mono text-[10px] tracking-[0.18em] text-[#FFD5A2]/80">
            <span>GLASS INTERFACE</span>
            <span>02</span>
          </div>
        </div>
      </div>
    );
  }

  /* 03 — Smart Expense Tracker: Floating Desktop + Smartphone Financial Mockups */
  const monthlyBars = [48, 72, 60, 88, 66, 79];
  const activeCat = DONUT_CATEGORIES[selectedSlice] ?? DONUT_CATEGORIES[0];

  return (
    <div
      className="relative flex w-full items-center justify-center py-2 sm:h-[330px] sm:py-0 md:h-[clamp(270px,42dvh,400px)]"
      style={{ perspective: "1300px" }}
    >
      {/* Floating Desktop Analytics Frame */}
      <div
        className="relative w-[92%] max-w-[480px] -translate-x-2 rounded-[24px] border border-white/90 bg-[#FFFCF8]/94 p-3.5 shadow-[0_32px_70px_rgba(65,35,15,0.15),inset_0_1px_1px_rgba(255,255,255,1)] transition-transform duration-500 ease-out group-hover/card:scale-[1.02] sm:-translate-x-4 sm:p-4 lg:p-5"
        style={{
          transform: `rotateY(${isActive ? "-5deg" : "-11deg"}) rotateX(3deg) translate3d(${(
            parallaxOffset * 0.45
          ).toFixed(1)}px, 0, 0)`,
        }}
      >
        <div className="flex items-center justify-between border-b border-[#41230F]/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Wallet className="h-3.5 w-3.5 text-[#F58A1F]" />
            <span className="font-heading-sans text-xs font-bold text-[#1C1009]">
              Expense Concept
            </span>
          </div>
          <span className="font-tech-mono rounded-full bg-[#F3EDE4] px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] text-[#67594D] uppercase">
            Concept Preview
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-12 gap-3">
          {/* Monthly Spending Bar Chart */}
          <div className="col-span-7 rounded-2xl bg-[#FAF6EF] p-3">
            <span className="font-tech-mono block text-[9px] font-semibold tracking-wider text-[#67594D] uppercase">
              Monthly Analytics
            </span>
            <div className="mt-2.5 flex h-[clamp(62px,10.5dvh,92px)] items-end gap-2">
              {monthlyBars.map((bar, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-[#41230F] via-[#F58A1F] to-[#FFD5A2] transition-all duration-700 ease-out"
                  style={{
                    height: isActive ? `${bar}%` : "22%",
                    transitionDelay: `${idx * 60}ms`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Interactive Donut Chart */}
          <div className="col-span-5 flex flex-col items-center justify-center rounded-2xl bg-[#F3EDE4]/85 p-3">
            <svg viewBox="0 0 100 100" className="h-20 w-20 -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="35"
                fill="none"
                stroke="rgba(65, 35, 15, 0.08)"
                strokeWidth="12"
              />
              {DONUT_CATEGORIES.map((slice, idx) => (
                <circle
                  key={slice.id}
                  cx="50"
                  cy="50"
                  r="35"
                  fill="none"
                  stroke={slice.color}
                  strokeWidth={selectedSlice === idx ? "14" : "11"}
                  strokeDasharray={slice.dash}
                  strokeDashoffset={slice.offset}
                  strokeLinecap="round"
                  className="cursor-pointer transition-all duration-300"
                  onMouseEnter={() => setSelectedSlice(idx)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSlice(idx);
                  }}
                />
              ))}
            </svg>
            <span className="font-tech-mono mt-1.5 text-[9px] font-semibold tracking-wider text-[#1C1009] uppercase">
              {activeCat.label}
            </span>
          </div>
        </div>

        {/* Transaction Card Preview Rows */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2 rounded-xl bg-[#F3EDE4]/70 px-3 py-2">
            <ArrowDownLeft className="h-3.5 w-3.5 text-[#13AA52]" />
            <span className="font-heading-sans text-[11px] font-semibold text-[#1C1009]">
              Income Flow
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-[#F3EDE4]/70 px-3 py-2">
            <ArrowUpRight className="h-3.5 w-3.5 text-[#F58A1F]" />
            <span className="font-heading-sans text-[11px] font-semibold text-[#1C1009]">
              Budget Track
            </span>
          </div>
        </div>
      </div>

      {/* Floating Overlapping Smartphone Mockup */}
      <div
        className="luxury-glass absolute right-1 bottom-2 z-20 hidden w-[156px] rounded-[26px] border border-white/90 p-3 shadow-[0_28px_60px_rgba(28,16,9,0.22)] sm:block"
        style={{
          transform: `translate3d(${(parallaxOffset * -0.55).toFixed(1)}px, 0, 50px) rotateY(-8deg)`,
        }}
      >
        <div className="mx-auto mb-2.5 h-1 w-8 rounded-full bg-[#41230F]/20" />
        <div className="rounded-2xl bg-gradient-to-br from-[#41230F] to-[#1C1009] p-3 text-[#FFFCF8]">
          <div className="flex items-center justify-between">
            <PiggyBank className="h-4 w-4 text-[#FFD5A2]" />
            <span className="font-tech-mono text-[8px] tracking-wider text-[#F58A1F] uppercase">
              Savings
            </span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#FFA743] to-[#FFD5A2]" />
          </div>
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="h-5 rounded-lg bg-[#F3EDE4]" />
          <div className="h-5 rounded-lg bg-[#F3EDE4]/70" />
        </div>
      </div>
    </div>
  );
}
