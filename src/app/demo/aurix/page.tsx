"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  Bot,
  Cpu,
  Database,
  ExternalLink,
  Mic,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  Square,
  Terminal,
} from "lucide-react";

type AurixPage = "dashboard" | "assistant" | "memory" | "health";
type CoreState = "STANDBY" | "LISTENING" | "PLANNING" | "EXECUTING" | "VERIFIED";

interface ExecutionTrace {
  id: number;
  prompt: string;
  steps: Array<{ stage: string; detail: string; status: "done" | "recovered" }>;
}

const SAMPLE_COMMANDS = [
  "Open VS Code workspace and summarize recent git status",
  "Launch Playwright browser audit on local portfolio server",
  "Search FTS5 memory for workflow checkpoint configuration",
];

const INITIAL_MEMORY = [
  {
    key: "workflow.browser_audit",
    summary: "Playwright Chromium verification pattern for local dev servers",
    tags: "M7 · Playwright · QA",
  },
  {
    key: "recovery.window_focus_retry",
    summary: "Bounded UIAutomation foreground focus recovery checkpoint",
    tags: "M9 · UIA · Retry",
  },
  {
    key: "audio.vad_standby",
    summary: "Local WebRTC VAD wake-word standby loop with zero cloud idle traffic",
    tags: "Audio DSP · Local",
  },
];

export default function AurixDemoPage() {
  const [page, setPage] = useState<AurixPage>("dashboard");
  const [coreState, setCoreState] = useState<CoreState>("STANDBY");
  const [micActive, setMicActive] = useState(false);
  const [commandInput, setCommandInput] = useState("");
  const [memoryQuery, setMemoryQuery] = useState("");
  const [checkpointVersion, setCheckpointVersion] = useState(4);
  const [traces, setTraces] = useState<ExecutionTrace[]>([
    {
      id: 1,
      prompt: "Run M9 health probe across audio DSP, SQLite FTS5, and Gemini Live channel",
      steps: [
        {
          stage: "M5 Planner",
          detail: "Decomposed diagnostics probe into 3 subsystem checks.",
          status: "done",
        },
        {
          stage: "M9 Recovery Watch",
          detail: "Verified bounded retry policy and persisted checkpoint #4.",
          status: "recovered",
        },
      ],
    },
  ]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;
    setCoreState("PLANNING");
    window.setTimeout(() => setCoreState("EXECUTING"), 220);
    window.setTimeout(() => {
      setCoreState("VERIFIED");
      setTraces((prev) => [
        {
          id: Date.now(),
          prompt: trimmed,
          steps: [
            {
              stage: "M5 Planner",
              detail: `Parsed intent for "${trimmed}" into structured tool steps.`,
              status: "done",
            },
            {
              stage: "Execution Layer",
              detail: "Dispatched UIAutomation / Playwright action handler (web demo simulation).",
              status: "done",
            },
            {
              stage: "M9 Self-Correction",
              detail: "Post-condition verified · Checkpoint state preserved.",
              status: "recovered",
            },
          ],
        },
        ...prev,
      ]);
      setCommandInput("");
    }, 620);
  };

  const filteredMemory = INITIAL_MEMORY.filter((item) => {
    const q = memoryQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.key.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.tags.toLowerCase().includes(q)
    );
  });

  const navItems: Array<{
    id: AurixPage;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "dashboard", label: "Command Center", icon: Activity },
    { id: "assistant", label: "AI Assistant", icon: Bot },
    { id: "memory", label: "Memory (FTS5)", icon: Database },
    { id: "health", label: "System Health (M9)", icon: ShieldAlert },
  ];

  return (
    <div className="min-h-screen bg-[#070B12] text-[#E6F1FF]">
      {/* Top Interactive Demo Bar */}
      <header className="sticky top-0 z-30 border-b border-cyan-400/15 bg-[#070B12]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/90 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio</span>
            </Link>
            <span className="hidden rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#00F0FF] uppercase sm:inline-block">
              Interactive Web Demo · AURIX Desktop Agent
            </span>
          </div>

          <a
            href="https://github.com/Debasishpradhan18/AURIX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/90 transition hover:bg-white/10"
          >
            <span>GitHub Repo</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-7 sm:px-6 lg:grid-cols-12">
        {/* Sidebar matching aurix/ui/pages */}
        <aside className="rounded-2xl border border-cyan-400/15 bg-[#0D1422] p-4 lg:col-span-3">
          <div className="mb-4 border-b border-white/10 pb-4">
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#00F0FF]">
              AURIX // PySide6
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Advanced Unified Reasoning & Intelligent eXecution
            </p>
          </div>

          <nav className="space-y-1.5" aria-label="AURIX views">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPage(item.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                    active
                      ? "border border-cyan-400/40 bg-cyan-400/12 text-[#00F0FF]"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-6 rounded-xl border border-white/10 bg-[#070B12]/70 p-3 font-mono text-[11px] text-slate-400">
            <div className="flex items-center justify-between">
              <span>CORE STATE</span>
              <span className="text-[#00F0FF]">{coreState}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between">
              <span>CHECKPOINT</span>
              <span className="text-slate-200">v{checkpointVersion}</span>
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="space-y-5 lg:col-span-9">
          {page === "dashboard" && (
            <>
              <div className="rounded-2xl border border-cyan-400/15 bg-[#0D1422] p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h1 className="text-xl font-bold text-white sm:text-2xl">
                      AURIX Command Center
                    </h1>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                      Real-time telemetry, autonomous execution, and local wake-word standby
                    </p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-xs text-[#00F0FF]">
                    <span className="h-2 w-2 rounded-full bg-[#00F0FF]" />
                    {coreState}
                  </span>
                </div>

                {/* Central AI Core Orb + Controls */}
                <div className="mt-6 flex flex-col items-center gap-6 rounded-2xl border border-white/10 bg-[#070B12]/70 p-6 sm:flex-row">
                  <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                    <div
                      className={`absolute inset-0 rounded-full border border-cyan-400/50 transition-transform duration-500 ${
                        coreState === "LISTENING" || coreState === "EXECUTING"
                          ? "scale-110 shadow-[0_0_32px_rgba(0,240,255,0.4)]"
                          : "scale-100"
                      }`}
                    />
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/30 to-amber-500/20 font-mono text-xs font-bold tracking-widest text-[#00F0FF]">
                      AURIX
                    </div>
                  </div>

                  <div className="flex-1 text-center sm:text-left">
                    <p className="font-mono text-sm font-semibold text-white">
                      {micActive
                        ? "Microphone Standby Armed · Say 'Hey Aurix'"
                        : "Press Activate or run a command simulation below"}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Gemini Live API · UIAutomation · Playwright · SQLite FTS5
                    </p>

                    <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:justify-start">
                      <button
                        type="button"
                        onClick={() => setCoreState("LISTENING")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2 text-xs font-bold text-[#070B12] transition hover:bg-cyan-300"
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>Activate</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setMicActive((m) => !m);
                          setCoreState((s) =>
                            s === "LISTENING" ? "STANDBY" : "LISTENING",
                          );
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                      >
                        <Mic className="h-3.5 w-3.5 text-[#00F0FF]" />
                        <span>{micActive ? "Mute Mic" : "Toggle Mic"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setMicActive(false);
                          setCoreState("STANDBY");
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/25"
                      >
                        <Square className="h-3 w-3" />
                        <span>Stop</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Telemetry Summary Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#0D1422] p-4">
                  <p className="font-mono text-[11px] text-slate-400 uppercase">
                    Multimodal Engine
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-white">
                    Gemini Live + 2.5 Flash Vision
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0D1422] p-4">
                  <p className="font-mono text-[11px] text-slate-400 uppercase">
                    Desktop & Web Control
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-white">
                    Windows UIA + Playwright
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0D1422] p-4">
                  <p className="font-mono text-[11px] text-slate-400 uppercase">
                    Self-Correction (M9)
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-white">
                    Bounded Retry & Recovery Log
                  </p>
                </div>
              </div>
            </>
          )}

          {page === "assistant" && (
            <div className="rounded-2xl border border-cyan-400/15 bg-[#0D1422] p-6">
              <h2 className="text-lg font-bold text-white">
                Command & M5/M9 Execution Simulator
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Test how AURIX plans multi-step Windows / browser tasks and verifies outcomes.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  executeCommand(commandInput);
                }}
                className="mt-4 flex gap-2"
              >
                <input
                  type="text"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  placeholder="Enter a desktop agent instruction..."
                  className="flex-1 rounded-xl border border-white/15 bg-[#070B12] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold text-[#070B12] hover:bg-cyan-300"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Execute</span>
                </button>
              </form>

              <div className="mt-3 flex flex-wrap gap-2">
                {SAMPLE_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => executeCommand(cmd)}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              <div className="mt-6 space-y-4">
                {traces.map((trace) => (
                  <div
                    key={trace.id}
                    className="rounded-xl border border-white/10 bg-[#070B12]/80 p-4"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs text-[#00F0FF]">
                      <Terminal className="h-3.5 w-3.5" />
                      <span>{trace.prompt}</span>
                    </div>
                    <div className="mt-3 space-y-2 border-l border-cyan-400/30 pl-3">
                      {trace.steps.map((s) => (
                        <div key={s.stage} className="text-xs">
                          <span className="font-mono font-semibold text-amber-300">
                            {s.stage}:{" "}
                          </span>
                          <span className="text-slate-300">{s.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === "memory" && (
            <div className="rounded-2xl border border-cyan-400/15 bg-[#0D1422] p-6">
              <h2 className="text-lg font-bold text-white">
                Persistent SQLite + FTS5 Memory (M6 / M7)
              </h2>
              <input
                type="text"
                value={memoryQuery}
                onChange={(e) => setMemoryQuery(e.target.value)}
                placeholder="Search workflows, Playwright, UIA, audio..."
                className="mt-4 w-full rounded-xl border border-white/15 bg-[#070B12] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              <div className="mt-4 space-y-3">
                {filteredMemory.map((item) => (
                  <div
                    key={item.key}
                    className="rounded-xl border border-white/10 bg-[#070B12]/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#00F0FF]">
                        {item.key}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {item.tags}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-300">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === "health" && (
            <div className="rounded-2xl border border-cyan-400/15 bg-[#0D1422] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    System Health & Diagnostics (M9)
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Subsystems, runtime recovery checkpoints, and Online/Offline mode separation
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setCheckpointVersion((v) => (v > 1 ? v - 1 : 4))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-[#00F0FF] hover:bg-cyan-400/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Rollback Checkpoint (v{checkpointVersion})</span>
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#070B12]/70 p-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                    <Cpu className="h-4 w-4 text-[#00F0FF]" />
                    <span>LOCAL OFFLINE MODE</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-200">
                    WebRTC VAD wake-word detection + SQLite FTS5 local memory + checkpoint rollback
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#070B12]/70 p-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                    <Activity className="h-4 w-4 text-amber-400" />
                    <span>ONLINE REASONING MODE</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-200">
                    Gemini Live duplex audio + multimodal vision (`gemini-2.5-flash`) + web workflows
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
