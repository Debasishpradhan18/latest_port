import fs from "fs";
import path from "path";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { DarkContrastSection } from "@/components/DarkContrastSection";
import { DevelopmentJourney } from "@/components/DevelopmentJourney";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HorizontalProjects } from "@/components/HorizontalProjects";
import { Navbar } from "@/components/Navbar";
import { PageLoader } from "@/components/PageLoader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SkillsScene } from "@/components/SkillsScene";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { TechnologyMarquee } from "@/components/TechnologyMarquee";
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  const hasResumeFile = fs.existsSync(
    path.join(process.cwd(), "public", "resume.pdf"),
  );
  const resumeUrl = hasResumeFile
    ? "/resume.pdf"
    : portfolioData.contact.links.resume?.trim() || null;

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#FAF6EF] text-[#1C1009]">
        <PageLoader />
        <div className="grain-overlay" aria-hidden="true" />
        <ScrollProgress />
        <Navbar resumeUrl={resumeUrl} />
        <main>
          <Hero resumeUrl={resumeUrl} />
          <TechnologyMarquee />
          <About resumeUrl={resumeUrl} />
          <DevelopmentJourney />
          <SkillsScene />
          <HorizontalProjects />
          <DarkContrastSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
