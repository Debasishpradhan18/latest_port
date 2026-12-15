import { createHash } from "crypto";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { portfolioData } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  formLoadedAt?: unknown;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_TTL_MS = 2 * 60 * 1000;

const rateLimitStore = new Map<string, number[]>();
const duplicateStore = new Map<string, number>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function checkRateLimit(ip: string, now: number): { allowed: boolean; retryAfterSec: number } {
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000),
    );
    rateLimitStore.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

function pruneRateLimits(now: number) {
  for (const [key, timestamps] of rateLimitStore.entries()) {
    const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      rateLimitStore.delete(key);
    } else {
      rateLimitStore.set(key, active);
    }
  }
}

function pruneDuplicates(now: number) {
  for (const [hash, ts] of duplicateStore.entries()) {
    if (now - ts >= DUPLICATE_TTL_MS) {
      duplicateStore.delete(hash);
    }
  }
}

export async function GET() {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const fromAddress = process.env.CONTACT_FROM_EMAIL?.trim() || smtpUser || "";

  const resendReady = Boolean(resendApiKey && fromAddress);
  const smtpReady = Boolean(smtpHost && smtpUser && smtpPass && fromAddress);

  return NextResponse.json({
    configured: resendReady || smtpReady,
    provider: resendReady ? "resend" : smtpReady ? "smtp" : "none",
  });
}

export async function POST(request: Request) {
  const now = Date.now();
  pruneRateLimits(now);
  const clientIp = getClientIp(request);

  const rate = checkRateLimit(clientIp, now);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Too many messages sent recently. Please try again in a few minutes.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  // Honeypot spam trap
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Unable to process submission." },
      { status: 400 },
    );
  }

  // Automated instant-submit check
  if (
    typeof body.formLoadedAt === "number" &&
    Number.isFinite(body.formLoadedAt) &&
    now - body.formLoadedAt < 1200
  ) {
    return NextResponse.json(
      { error: "Please take a moment before submitting the form." },
      { status: 400 },
    );
  }

  const rawName = typeof body.name === "string" ? sanitizeHeaderValue(body.name) : "";
  const rawEmail = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const rawSubject =
    typeof body.subject === "string" ? sanitizeHeaderValue(body.subject) : "";
  const rawMessage = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};

  if (rawName.length < 2 || rawName.length > 100) {
    fieldErrors.name = "Please enter your full name (2–100 characters).";
  }

  if (
    rawEmail.length < 5 ||
    rawEmail.length > 160 ||
    !EMAIL_REGEX.test(rawEmail)
  ) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (rawSubject.length < 2 || rawSubject.length > 160) {
    fieldErrors.subject = "Please enter a subject (2–160 characters).";
  }

  if (rawMessage.length < 10 || rawMessage.length > 3000) {
    fieldErrors.message = "Please enter a message between 10 and 3000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        error: "Please fix the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  // Prevent duplicate submissions
  pruneDuplicates(now);
  const payloadHash = createHash("sha256")
    .update(`${rawEmail}|${rawSubject}|${rawMessage}`)
    .digest("hex");

  if (duplicateStore.has(payloadHash)) {
    return NextResponse.json(
      {
        error:
          "This exact message was just sent. Please wait a couple of minutes before submitting again.",
      },
      { status: 409 },
    );
  }

  const recipientEmail = portfolioData.contact.email;
  const formattedSubject = `Portfolio Contact | ${rawSubject} | ${rawName}`;
  const submittedAt = new Date(now).toISOString();

  const textBody = [
    `New portfolio contact submission`,
    `----------------------------------------`,
    `Sender Name:  ${rawName}`,
    `Sender Email: ${rawEmail}`,
    `Subject:      ${rawSubject}`,
    `Submitted At: ${submittedAt}`,
    ``,
    `Message:`,
    rawMessage,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Inter, Arial, sans-serif; color: #1C1009; background: #FAF6EF; padding: 24px; border-radius: 16px;">
      <h2 style="margin: 0 0 12px; color: #41230F;">New Portfolio Contact Message</h2>
      <p style="margin: 4px 0;"><strong>Full Name:</strong> ${escapeHtml(rawName)}</p>
      <p style="margin: 4px 0;"><strong>Email Address:</strong> ${escapeHtml(rawEmail)}</p>
      <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(rawSubject)}</p>
      <p style="margin: 4px 0 16px;"><strong>Submitted At:</strong> ${escapeHtml(submittedAt)}</p>
      <div style="background: #FFFCF8; border: 1px solid #E9DEC9; border-radius: 12px; padding: 16px; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(
        rawMessage,
      )}</div>
    </div>
  `;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const fromAddress = process.env.CONTACT_FROM_EMAIL?.trim() || smtpUser || "";

  if (resendApiKey) {
    if (!fromAddress) {
      return NextResponse.json(
        {
          error:
            "CONTACT_FROM_EMAIL must be configured on the server to send messages via Resend.",
        },
        { status: 503 },
      );
    }

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipientEmail],
          reply_to: rawEmail,
          subject: formattedSubject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        const detail = await resendRes.text();
        console.error("Resend delivery failed:", resendRes.status, detail);
        return NextResponse.json(
          { error: "Unable to deliver your message right now. Please try again later." },
          { status: 502 },
        );
      }

      duplicateStore.set(payloadHash, now);
      return NextResponse.json({ ok: true, deliveredAt: submittedAt });
    } catch (error) {
      console.error("Resend network error:", error);
      return NextResponse.json(
        { error: "Email delivery service error. Please try again later." },
        { status: 502 },
      );
    }
  }

  if (smtpHost && smtpUser && smtpPass && fromAddress) {
    try {
      const port = Number(process.env.SMTP_PORT || "465");
      const secure =
        process.env.SMTP_SECURE !== undefined
          ? process.env.SMTP_SECURE === "true"
          : port === 465;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: fromAddress,
        to: recipientEmail,
        replyTo: rawEmail,
        subject: formattedSubject,
        text: textBody,
        html: htmlBody,
      });

      duplicateStore.set(payloadHash, now);
      return NextResponse.json({ ok: true, deliveredAt: submittedAt });
    } catch (error) {
      console.error("SMTP delivery failed:", error);
      return NextResponse.json(
        { error: "Unable to deliver your message via SMTP. Please try again later." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json(
    {
      error:
        "Email delivery is not configured on the server yet. Please configure SMTP or Resend credentials in .env.local, or email debasishpradhan826@gmail.com directly.",
    },
    { status: 503 },
  );
}
