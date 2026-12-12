import type { Metadata, Viewport } from "next";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

const PAGE_TITLE = "Debasish Pradhan | Software Developer";
const PAGE_DESCRIPTION =
  "Explore the portfolio of Debasish Pradhan, a final-year Computer Science Engineering student and software developer interested in web development and problem-solving.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  authors: [{ name: portfolioData.identity.fullName }],
  keywords: [
    "Debasish Pradhan",
    "Software Developer",
    "Computer Science Engineering",
    "Web Development",
    "React.js",
    "Express.js",
    "Python",
    "JavaScript",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    url: "/",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: portfolioData.identity.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF6EF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-[#FAF6EF] text-[#1C1009] selection:bg-[#FFD5A2]/60 selection:text-[#1C1009]">
        {children}
      </body>
    </html>
  );
}
