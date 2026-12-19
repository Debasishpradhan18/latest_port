"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MessageSquare,
  ShieldCheck,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";

type Role = "student" | "faculty" | "admin";
type StudentModule =
  | "overview"
  | "attendance"
  | "examination"
  | "timetable"
  | "fees"
  | "proctor"
  | "grievance";

const INITIAL_TICKETS = [
  {
    id: "GRV-104",
    subject: "Lab Workstation Software Update",
    category: "Infrastructure",
    status: "In Review",
  },
  {
    id: "GRV-098",
    subject: "Exam Hall Admit Card Correction",
    category: "Examination",
    status: "Resolved",
  },
];

const ATTENDANCE_COURSES = [
  { code: "CS701", name: "Database Management Systems", attended: 34, total: 38, color: "#079BB5" },
  { code: "CS702", name: "Computer Networks", attended: 29, total: 34, color: "#16A34A" },
  { code: "CS703", name: "Software Engineering", attended: 31, total: 34, color: "#7C3AED" },
  { code: "CS704", name: "Design & Analysis of Algorithms", attended: 36, total: 40, color: "#EA8000" },
];

const TIMETABLE_DAYS = [
  {
    day: "Monday",
    slots: [
      "09:00 · DBMS (CS701) · LH-204",
      "10:15 · Algorithms (CS704) · LH-108",
      "11:30 · Full-Stack Lab · CS-Lab 2",
    ],
  },
  {
    day: "Tuesday",
    slots: [
      "09:00 · Computer Networks (CS702) · LH-202",
      "10:15 · Software Engineering (CS703) · LH-105",
      "14:00 · DBMS Lab · CS-Lab 1",
    ],
  },
  {
    day: "Wednesday",
    slots: [
      "09:00 · Algorithms (CS704) · LH-108",
      "11:00 · Networks Lab · Net-Lab",
      "15:00 · Proctor Counseling · Room 302",
    ],
  },
];

export default function ErpSystemDemoPage() {
  const [role, setRole] = useState<Role>("student");
  const [activeModule, setActiveModule] = useState<StudentModule>("overview");
  const [feePaid, setFeePaid] = useState(false);
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketCategory, setTicketCategory] = useState("Academic");
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, boolean>>({
    "STU-01": true,
    "STU-02": true,
    "STU-03": false,
    "STU-04": true,
  });

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = ticketSubject.trim();
    if (!trimmed) return;
    setTickets((prev) => [
      {
        id: `GRV-${105 + prev.length}`,
        subject: trimmed,
        category: ticketCategory,
        status: "Open",
      },
      ...prev,
    ]);
    setTicketSubject("");
  };

  const resolveTicket = (id: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "Resolved" } : t)),
    );
  };

  const moduleCards: Array<{
    id: StudentModule;
    title: string;
    subtitle: string;
    accent: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: "attendance",
      title: "Attendance",
      subtitle: "89.0% Overall · Gauges",
      accent: "#079BB5",
      icon: CalendarCheck,
    },
    {
      id: "examination",
      title: "Examination",
      subtitle: "Marksheet & SGPA",
      accent: "#16A34A",
      icon: BookOpen,
    },
    {
      id: "proctor",
      title: "Proctor",
      subtitle: "Faculty Mentor Info",
      accent: "#475569",
      icon: UserCheck,
    },
    {
      id: "fees",
      title: "Due Amount",
      subtitle: feePaid ? "₹0 Due · Paid" : "₹18,500 Semester Fee",
      accent: "#DC3545",
      icon: Wallet,
    },
    {
      id: "timetable",
      title: "Timetable",
      subtitle: "Weekly Class Schedule",
      accent: "#7C3AED",
      icon: Calendar,
    },
    {
      id: "grievance",
      title: "Raise a Problem",
      subtitle: `${tickets.length} Support Tickets`,
      accent: "#EA8000",
      icon: MessageSquare,
    },
  ];

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F1F5F9]">
      {/* Top Interactive Demo Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#08090C]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/90 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio</span>
            </Link>
            <span className="hidden rounded-full border border-[#079BB5]/40 bg-[#079BB5]/15 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#38BDF8] uppercase sm:inline-block">
              Interactive Demo · Campus ERP
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full border border-white/10 bg-[#121622] p-1">
              {(["student", "faculty", "admin"] as Role[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRole(r);
                    setActiveModule("overview");
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition ${
                    role === r
                      ? "bg-[#079BB5] text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <a
              href="https://github.com/Debasishpradhan18/ERP-SYSTEM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/90 transition hover:bg-white/10"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Greeting Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#121622] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#38BDF8] uppercase">
              {role === "student"
                ? "Student Portal · student@campus.edu"
                : role === "faculty"
                  ? "Faculty Portal · faculty@campus.edu"
                  : "Admin Portal · admin@campus.edu"}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {role === "student"
                ? "Welcome, Debasish · B.Tech Computer Science & Engineering"
                : role === "faculty"
                  ? "Faculty Academic & Attendance Control"
                  : "Campus Operations & Grievance Console"}
            </h1>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#171D2B] px-4 py-2.5 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 text-[#079BB5]" />
            <span>MERN Architecture Simulation</span>
          </div>
        </div>

        {/* Role Views */}
        {role === "student" && (
          <div className="space-y-6">
            {/* 6 Signature Module Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {moduleCards.map((card) => {
                const Icon = card.icon;
                const selected = activeModule === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() =>
                      setActiveModule(selected ? "overview" : card.id)
                    }
                    className={`group rounded-2xl border p-5 text-left transition ${
                      selected
                        ? "border-white/40 bg-[#171D2B]"
                        : "border-white/10 bg-[#121622] hover:border-white/25 hover:bg-[#171D2B]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg"
                        style={{ backgroundColor: card.accent }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {selected ? "Active View" : "Open Module →"}
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-white">
                      {card.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">{card.subtitle}</p>
                  </button>
                );
              })}
            </div>

            {/* Interactive Module Workspace */}
            <div className="rounded-2xl border border-white/10 bg-[#121622] p-6">
              {(activeModule === "overview" || activeModule === "attendance") && (
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Subject-Wise Attendance Gauges
                  </h3>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {ATTENDANCE_COURSES.map((c) => {
                      const pct = Math.round((c.attended / c.total) * 100);
                      return (
                        <div
                          key={c.code}
                          className="rounded-xl border border-white/10 bg-[#171D2B] p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs text-slate-400">
                              {c.code}
                            </span>
                            <span
                              className="font-mono text-sm font-bold"
                              style={{ color: c.color }}
                            >
                              {pct}%
                            </span>
                          </div>
                          <p className="mt-2 text-sm font-semibold text-white">
                            {c.name}
                          </p>
                          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${pct}%`, backgroundColor: c.color }}
                            />
                          </div>
                          <p className="mt-2 font-mono text-[11px] text-slate-400">
                            {c.attended} / {c.total} classes attended
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeModule === "examination" && (
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Examination Marksheet Summary
                  </h3>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-white/10 text-xs text-slate-400 uppercase">
                        <tr>
                          <th className="py-2.5 pr-4">Course</th>
                          <th className="py-2.5 pr-4">Credits</th>
                          <th className="py-2.5 pr-4">Grade</th>
                          <th className="py-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-200">
                        <tr>
                          <td className="py-3 pr-4">Database Management Systems</td>
                          <td className="py-3 pr-4">4</td>
                          <td className="py-3 pr-4 font-semibold text-[#16A34A]">O</td>
                          <td className="py-3">Cleared</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4">Design & Analysis of Algorithms</td>
                          <td className="py-3 pr-4">4</td>
                          <td className="py-3 pr-4 font-semibold text-[#16A34A]">E</td>
                          <td className="py-3">Cleared</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4">Computer Networks</td>
                          <td className="py-3 pr-4">3</td>
                          <td className="py-3 pr-4 font-semibold text-[#38BDF8]">A</td>
                          <td className="py-3">Cleared</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeModule === "proctor" && (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      Proctor & Mentor Details
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Department of Computer Science & Engineering · Academic Section A
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#171D2B] px-4 py-3 text-xs text-slate-300">
                    Counseling Slot: Wednesday · 15:00 – 16:00 · Room 302
                  </div>
                </div>
              )}

              {activeModule === "fees" && (
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      Semester Fee & Payment Simulation
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {feePaid
                        ? "Transaction simulated: ₹18,500 receipt recorded."
                        : "Outstanding academic installment: ₹18,500 (Interactive Demo Simulation)"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeePaid((prev) => !prev)}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white transition ${
                      feePaid
                        ? "bg-[#16A34A] hover:bg-[#15803D]"
                        : "bg-[#DC3545] hover:bg-[#B91C1C]"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      {feePaid ? "Marked Paid (Reset Demo)" : "Simulate Fee Payment"}
                    </span>
                  </button>
                </div>
              )}

              {activeModule === "timetable" && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {TIMETABLE_DAYS.map((d) => (
                    <div
                      key={d.day}
                      className="rounded-xl border border-white/10 bg-[#171D2B] p-4"
                    >
                      <h4 className="font-mono text-xs font-semibold text-[#A78BFA] uppercase">
                        {d.day}
                      </h4>
                      <ul className="mt-3 space-y-2 text-xs text-slate-300">
                        {d.slots.map((slot) => (
                          <li
                            key={slot}
                            className="rounded-lg bg-white/5 px-3 py-2"
                          >
                            {slot}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {activeModule === "grievance" && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <form onSubmit={handleSubmitTicket} className="space-y-3">
                    <h3 className="text-lg font-bold text-white">
                      Raise a Grievance Ticket
                    </h3>
                    <input
                      type="text"
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      placeholder="Describe the campus issue..."
                      className="w-full rounded-xl border border-white/15 bg-[#171D2B] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#EA8000] focus:outline-none"
                    />
                    <div className="flex gap-3">
                      <select
                        value={ticketCategory}
                        onChange={(e) => setTicketCategory(e.target.value)}
                        className="rounded-xl border border-white/15 bg-[#171D2B] px-3 py-2 text-sm text-white focus:outline-none"
                      >
                        <option>Academic</option>
                        <option>Infrastructure</option>
                        <option>Examination</option>
                      </select>
                      <button
                        type="submit"
                        className="rounded-xl bg-[#EA8000] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#D97706]"
                      >
                        Submit Ticket
                      </button>
                    </div>
                  </form>

                  <div className="space-y-2.5">
                    <h4 className="font-mono text-xs text-slate-400 uppercase">
                      Ticket Log
                    </h4>
                    {tickets.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-[#171D2B] px-4 py-3 text-sm"
                      >
                        <div>
                          <p className="font-medium text-white">{t.subject}</p>
                          <p className="font-mono text-[11px] text-slate-400">
                            {t.id} · {t.category}
                          </p>
                        </div>
                        <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-[#FBBF24]">
                          {t.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {role === "faculty" && (
          <div className="rounded-2xl border border-white/10 bg-[#121622] p-6">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-[#079BB5]" />
              <h2 className="text-lg font-bold text-white">
                Quick Attendance Marker — CS701 (DBMS)
              </h2>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {Object.entries(attendanceRecords).map(([id, present]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() =>
                    setAttendanceRecords((prev) => ({ ...prev, [id]: !present }))
                  }
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#171D2B] px-4 py-3 text-sm"
                >
                  <span className="font-mono text-slate-200">{id}</span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                      present
                        ? "bg-[#16A34A]/20 text-[#4ADE80]"
                        : "bg-[#DC3545]/20 text-[#F87171]"
                    }`}
                  >
                    {present ? "Present" : "Absent"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {role === "admin" && (
          <div className="rounded-2xl border border-white/10 bg-[#121622] p-6">
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-[#079BB5]" />
              <h2 className="text-lg font-bold text-white">
                Grievance Queue Resolution
              </h2>
            </div>
            <div className="mt-4 space-y-3">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#171D2B] px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t.subject}
                    </p>
                    <p className="font-mono text-xs text-slate-400">
                      {t.id} · {t.category} · {t.status}
                    </p>
                  </div>
                  {t.status !== "Resolved" && (
                    <button
                      type="button"
                      onClick={() => resolveTicket(t.id)}
                      className="rounded-full bg-[#16A34A] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#15803D]"
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
